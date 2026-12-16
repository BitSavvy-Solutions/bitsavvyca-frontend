import { projectsOf } from '../../data/team';

// Deterministic pseudo-random number in [0, 1) from a string, so the layout is identical on every load.
const seeded = (text) => {
  // Turn the text into a number (FNV-1a hash).
  let h = 0x811c9dc5;
  for (const ch of text) {
    h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193);
  }
  h >>>= 4;
  // Extra bit-mixing so similar inputs ("sx1", "sx2"…) don't give similar outputs.
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 0x100000000;
};

/**
 * Tiny force-directed layout (no dependencies):
 *  - every node pushes every other node away (repulsion)
 *  - each person is pulled towards the projects they work on (springs)
 *  - everything is gently pulled to the centre and kept inside the frame
 * Runs once, synchronously; fine for up to a few hundred people.
 */
export function layoutConstellation(members, { width, height, withJoinNode = true }) {
  const projects = projectsOf(members);
  const cx = width / 2;
  const cy = height / 2;

  // Project hubs are pinned on a wide ellipse; people settle around the hubs they belong to.
  const nodes = [
    ...projects.map((name, i) => {
      const angle = (2 * Math.PI * i) / projects.length - Math.PI / 2 + (width > height ? 0.4 : 0);
      const spread = projects.length > 1 ? 1 : 0;
      return {
        id: `p:${name}`, kind: 'project', name, pinned: true,
        x: cx + Math.cos(angle) * width * (width > height ? 0.3 : 0.27) * spread,
        y: cy + Math.sin(angle) * height * 0.3 * spread,
      };
    }),
    ...members.map((m) => ({
      id: `m:${m.slug}`,
      kind: 'member',
      member: m,
      x: cx + (seeded(m.slug) - 0.5) * width * 0.7,
      y: cy + (seeded(m.slug + 'y') - 0.5) * height * 0.7,
    })),
  ];
  if (withJoinNode) nodes.push({ id: 'join', kind: 'join', x: width - 70, y: height - 70, pinned: true });

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const links = members.flatMap((m) =>
    (m.projects || []).map((p) => ({ source: byId[`m:${m.slug}`], target: byId[`p:${p}`], slug: m.slug, project: p }))
  );

  // Scale forces with the canvas so the same code works for wide (desktop) and tall (phone) layouts.
  const scale = Math.min(width, height) / 620;
  const pad = 55;
  const linkLength = 120 * scale;
  const repulsion = 30000 * scale; // linear, so small canvases still keep labels apart
  const move = (n, dx, dy) => { if (!n.pinned) { n.x += dx; n.y += dy; } };

  for (let step = 0; step < 500; step++) {
    const cooling = 1 - step / 500;

    // Repulsion: keeps people from overlapping each other and the hubs.
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.max(Math.hypot(dx, dy), 1);
        const force = Math.min(repulsion / (dist * dist), 20) * cooling;
        move(a, (-dx / dist) * force, (-dy / dist) * force);
        move(b, (dx / dist) * force, (dy / dist) * force);
      }
    }

    // Springs: pull each person towards the projects they work on.
    for (const { source, target } of links) {
      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const dist = Math.max(Math.hypot(dx, dy), 1);
      const force = ((dist - linkLength) / dist) * 0.08 * cooling;
      move(source, dx * force, dy * force);
    }

    for (const n of nodes) {
      move(n, (cx - n.x) * 0.002, (cy - n.y) * 0.002);
      n.x = Math.min(width - pad, Math.max(pad, n.x));
      n.y = Math.min(height - pad, Math.max(pad, n.y));
    }
  }

  resolveLabelOverlaps(nodes, { width, height, pad });
  return { nodes, links };
}

/**
 * Forces treat nodes as points, but names are wide rectangles. This final pass gives each node
 * a box (circle + its label) and nudges overlapping boxes apart along the shortest direction.
 */
function resolveLabelOverlaps(nodes, { width, height, pad }) {
  const charWidth = width < 700 ? 8.2 : 7; // phones render labels at a larger relative size
  const gap = 6;

  const boxOf = (n) => {
    if (n.kind === 'project') {
      const half = Math.max(20, (n.name.length * charWidth * 1.2) / 2);
      return { left: n.x - half, right: n.x + half, top: n.y - 44, bottom: n.y + 20 };
    }
    const label = n.kind === 'member' ? n.member.name : 'your node?';
    const half = Math.max(28, (label.length * charWidth) / 2);
    return { left: n.x - half, right: n.x + half, top: n.y - 28, bottom: n.y + 48 };
  };

  for (let pass = 0; pass < 200; pass++) {
    let moved = false;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        if (a.pinned && b.pinned) continue;
        const A = boxOf(a);
        const B = boxOf(b);
        const overlapX = Math.min(A.right, B.right) - Math.max(A.left, B.left) + gap;
        const overlapY = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top) + gap;
        if (overlapX <= 0 || overlapY <= 0) continue;

        moved = true;
        // Push along whichever axis needs the smaller move.
        const alongX = overlapX < overlapY;
        const amount = (alongX ? overlapX : overlapY) / (a.pinned || b.pinned ? 1 : 2);
        const dir = alongX ? Math.sign(b.x - a.x) || 1 : Math.sign(b.y - a.y) || 1;
        const axis = alongX ? 'x' : 'y';
        if (!a.pinned) a[axis] -= dir * amount;
        if (!b.pinned) b[axis] += dir * amount;
      }
    }
    for (const n of nodes) {
      if (n.pinned) continue;
      n.x = Math.min(width - pad, Math.max(pad, n.x));
      n.y = Math.min(height - pad, Math.max(pad, n.y));
    }
    if (!moved) break;
  }
}

// Faint background stars, also deterministic.
export function backgroundStars(count, width, height) {
  return Array.from({ length: count }, (_, i) => ({
    x: seeded(`sx${i}`) * width,
    y: seeded(`sy${i}`) * height,
    r: 0.6 + seeded(`sr${i}`) * 1.2,
    delay: seeded(`sd${i}`) * 4,
  }));
}
