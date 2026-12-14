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

export const memberLinks = (member) =>
  [
    member.github && { label: 'GitHub', href: `https://github.com/${member.github}` },
    member.linkedin && { label: 'LinkedIn', href: member.linkedin },
  ].filter(Boolean);
