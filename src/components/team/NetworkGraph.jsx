import React, { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MemberAvatar from './MemberAvatar';
import { layoutConstellation, backgroundStars } from './constellationLayout';

const NARROW_QUERY = '(max-width: 700px)';
const subscribeNarrow = (onChange) => {
  const mq = window.matchMedia(NARROW_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
const getNarrow = () => window.matchMedia(NARROW_QUERY).matches;
const useIsNarrow = () => useSyncExternalStore(subscribeNarrow, getNarrow);

const initialsOf = (name) =>
  name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();

const same = (a, b) =>
  a && b && a.kind === b.kind && (a.kind === 'member' ? a.slug === b.slug : a.name === b.name);

function MemberNode({ node, clipId, state, handlers }) {
  const { member } = node;
  const [imgFailed, setImgFailed] = useState(false);
  const src = member.photo || (member.github && `https://github.com/${member.github}.png?size=96`);
  const r = 22;

  return (
    <g
      className={`c-node c-member ${state}`}
      transform={`translate(${node.x} ${node.y})`}
      role="link"
      tabIndex={0}
      aria-label={`${member.name}, ${member.role}`}
      {...handlers}
    >
      <circle className="c-halo" r={r + 8} />
      <circle className="c-body" r={r} />
      <text className="c-initials" dy="0.35em">{initialsOf(member.name)}</text>
      {src && !imgFailed && (
        <>
          <clipPath id={clipId}><circle r={r} /></clipPath>
          <image
            href={src}
            x={-r} y={-r} width={r * 2} height={r * 2}
            clipPath={`url(#${clipId})`}
            preserveAspectRatio="xMidYMid slice"
            onError={() => setImgFailed(true)}
          />
        </>
      )}
      <text className="c-label" y={r + 18}>{member.name}</text>
    </g>
  );
}

/**
 * Builders are nodes, projects are hubs.
 *  - solid line  = a project the person mainly works on (member.projects)
 *  - faint line  = every other project: everyone pitches in everywhere
 * Hover previews a node; click/tap pins it (on touch, a second tap opens the profile).
 */
export default function NetworkGraph({ members, height = 620, onJoin }) {
  const navigate = useNavigate();
  const uid = useId().replace(/:/g, '');
  const [hover, setHover] = useState(null);
  const [pin, setPin] = useState(null);
  const pointer = useRef('mouse');

  const narrow = useIsNarrow();
  const width = narrow ? 420 : 1000;
  const canvasHeight = narrow ? Math.round(height * 1.45) : height;

  const { nodes, links } = useMemo(
    () => layoutConstellation(members, { width, height: canvasHeight, withJoinNode: Boolean(onJoin) }),
    [members, width, canvasHeight, onJoin]
  );

  // Faint "supports" links: each person to every project they don't mainly work on.
  const supportLinks = useMemo(() => {
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const projects = nodes.filter((n) => n.kind === 'project');
    return members.flatMap((m) =>
      projects
        .filter((p) => !(m.projects || []).includes(p.name))
        .map((p) => ({ source: byId[`m:${m.slug}`], target: p, slug: m.slug, project: p.name }))
    );
  }, [nodes, members]);

  const stars = useMemo(() => backgroundStars(narrow ? 40 : 70, width, canvasHeight), [narrow, width, canvasHeight]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setPin(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const active = hover || pin;

  const main = useMemo(() => {
    if (!active) return null;
    const people = new Set();
    const projects = new Set();
    if (active.kind === 'member') {
      people.add(active.slug);
      links.filter((l) => l.slug === active.slug).forEach((l) => projects.add(l.project));
    } else {
      projects.add(active.name);
      links.filter((l) => l.project === active.name).forEach((l) => people.add(l.slug));
    }
    return { people, projects };
  }, [active, links]);

  const touches = (l) => (active.kind === 'member' ? l.slug === active.slug : l.project === active.name);
  const memberState = (slug) => {
    if (!main) return '';
    if (main.people.has(slug)) return 'lit';
    return active.kind === 'project' ? '' : 'dim';
  };
  const projectState = (name) => (!main ? '' : main.projects.has(name) ? 'lit' : '');
  const linkState = (l) => (!active ? '' : touches(l) ? 'lit' : 'dim');

  const openProfile = (slug) => navigate(`/team/${slug}`);

  // Mouse: click opens. Touch/pen: first tap pins, second tap on the same node opens.
  const memberHandlers = (slug) => {
    const target = { kind: 'member', slug };
    return {
      onMouseEnter: () => pointer.current === 'mouse' && setHover(target),
      onMouseLeave: () => setHover(null),
      onFocus: () => setHover(target),
      onBlur: () => setHover(null),
      onClick: (e) => {
        e.stopPropagation();
        if (pointer.current === 'mouse' || same(pin, target)) openProfile(slug);
        else setPin(target);
      },
      onKeyDown: (e) => e.key === 'Enter' && openProfile(slug),
    };
  };

  const toggleProject = (name) => {
    const target = { kind: 'project', name };
    setPin((p) => (same(p, target) ? null : target));
  };

  const shown = active?.kind === 'member' ? members.find((m) => m.slug === active.slug) : null;
  const others = shown ? nodes.filter((n) => n.kind === 'project' && !(shown.projects || []).includes(n.name)).length : 0;
  const projectLeads = active?.kind === 'project' ? links.filter((l) => l.project === active.name).length : 0;

  return (
    <div className="constellation network">
      <div className="constellation-scroll">
        <svg
          viewBox={`0 0 ${width} ${canvasHeight}`}
          className="constellation-svg"
          aria-label="The BitSavvy network: each builder linked to the projects they work on"
          onPointerDown={(e) => { pointer.current = e.pointerType || 'mouse'; }}
          onClick={() => setPin(null)}
        >
          <g className="c-sky" aria-hidden="true">
            {stars.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} style={{ animationDelay: `${s.delay}s` }} />
            ))}
          </g>

          <g aria-hidden="true">
            {supportLinks.map((l) => (
              <line
                key={`s-${l.slug}-${l.project}`}
                className={`c-link n-support ${linkState(l)}`}
                x1={l.source.x} y1={l.source.y} x2={l.target.x} y2={l.target.y}
              />
            ))}
            {links.map((l, i) => (
              <line
                key={`${l.slug}-${l.project}`}
                className={`c-link ${linkState(l)}`}
                x1={l.source.x} y1={l.source.y} x2={l.target.x} y2={l.target.y}
                style={{ animationDelay: `${i * 40}ms` }}
              />
            ))}
          </g>

          {nodes.map((node) => {
            if (node.kind === 'project') {
              return (
                <g
                  key={node.id}
                  className={`c-node c-project n-project ${projectState(node.name)}`}
                  transform={`translate(${node.x} ${node.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.name}: show who works on it`}
                  onMouseEnter={() => pointer.current === 'mouse' && setHover({ kind: 'project', name: node.name })}
                  onMouseLeave={() => setHover(null)}
                  onClick={(e) => { e.stopPropagation(); toggleProject(node.name); }}
                  onKeyDown={(e) => e.key === 'Enter' && toggleProject(node.name)}
                >
                  <circle className="c-ring" r={18} />
                  <circle className="c-core" r={7} />
                  <text className="c-project-label" y={-28}>{node.name}</text>
                </g>
              );
            }

            if (node.kind === 'join') {
              return (
                <g
                  key={node.id}
                  className="c-node c-join"
                  transform={`translate(${node.x} ${node.y})`}
                  role="link"
                  tabIndex={0}
                  aria-label="Join the network"
                  onClick={(e) => { e.stopPropagation(); onJoin(); }}
                  onKeyDown={(e) => e.key === 'Enter' && onJoin()}
                >
                  <circle r={22} />
                  <text className="c-initials" dy="0.35em">+</text>
                  <text className="c-label" y={40}>your node?</text>
                </g>
              );
            }

            return (
              <MemberNode
                key={node.id}
                node={node}
                clipId={`${uid}-${node.member.slug}`}
                state={memberState(node.member.slug)}
                handlers={memberHandlers(node.member.slug)}
              />
            );
          })}
        </svg>
      </div>

      <div className="constellation-info n-card" aria-live="polite">
        {shown ? (
          <>
            <div className="n-card-head">
              <MemberAvatar key={shown.slug} member={shown} size={40} />
              <div>
                <strong>{shown.name}</strong>
                <span className="muted">{shown.role}</span>
              </div>
            </div>
            {shown.projects?.length > 0 && (
              <span className="muted">
                Main work: {shown.projects.join(' · ')}
                {others > 0 && ` · supports ${others} more`}
              </span>
            )}
            <Link to={`/team/${shown.slug}`} className="n-card-link">
              Open profile <ArrowRight size={14} />
            </Link>
          </>
        ) : active?.kind === 'project' ? (
          <>
            <strong>{active.name}</strong>
            <span>{projectLeads} {projectLeads === 1 ? 'builder' : 'builders'} on it day to day · everyone pitches in</span>
          </>
        ) : (
          <span className="hint">Hover or tap a node to trace its connections</span>
        )}
      </div>
    </div>
  );
}
