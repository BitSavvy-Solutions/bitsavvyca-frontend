/**
 * BitSavvy team & contributors for the /team pages.
 *
 * Each person has their own file: content/team/<slug>.md (copy content/team/_template.md).
 * The file name becomes the page address /team/<slug>. Files starting with _ are ignored.
 * scripts/team-content-plugin.js reads and checks those files at build time.
 */

// Every content/team/*.md file, already turned into a member object by the plugin.
const files = import.meta.glob(['/content/team/*.md', '!/content/team/_*.md'], {
  eager: true,
  import: 'default',
});

export const team = Object.values(files);

export const projectsOf = (members) =>
  [...new Set(members.flatMap((m) => m.projects || []))].sort();

// Short, stable hash of a string. The network graph uses it to place people the same way on every load.
export function shortHash(text) {
  let h = 0x811c9dc5;
  for (const ch of text) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

export const memberLinks = (member) =>
  [
    member.github && { label: 'GitHub', href: `https://github.com/${member.github}` },
    member.linkedin && { label: 'LinkedIn', href: member.linkedin },
  ].filter(Boolean);
