// Vite plugin: turns each content/team/<slug>.md file into a member object at build time.
//
// The YAML at the top of the file (between the --- lines) becomes the member's fields,
// and the text below it becomes `bio` (rendered as markdown on the profile page).
// A file with a mistake stops the build with a clear message, so a typo never reaches
// the live site: the previous version simply stays online until the file is fixed.
import path from 'node:path';
import { parse } from 'yaml';

const TEAM_FILE = /\/content\/team\/[^/]+\.md$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const CALENDLY = /^https:\/\/calendly\.com\/[\w-]+(\/[\w-]+)*\/?$/;
const ALLOWED = ['name', 'role', 'type', 'github', 'linkedin', 'calendly', 'photo', 'projects', 'quote'];

export default function teamContent() {
  return {
    name: 'team-content',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0].replace(/\\/g, '/');
      if (!TEAM_FILE.test(file)) return null;
      return { code: `export default ${JSON.stringify(parseMemberFile(code, file))};`, map: null };
    },
  };
}

export function parseMemberFile(text, file) {
  const slug = path.basename(file, '.md');
  const where = `content/team/${slug}.md`;
  const fail = (message) => {
    throw new Error(`${where}: ${message}`);
  };

  if (!SLUG.test(slug)) fail('the file name must be lowercase letters, numbers and dashes, e.g. jane-doe.md');

  const match = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n([\s\S]*))?$/);
  if (!match) fail('the file must start with a --- line, then your details, then another --- line');

  let data;
  try {
    data = parse(match[1]) ?? {};
  } catch (error) {
    fail(`the details between the --- lines are not valid YAML (${error.message.split('\n')[0]})`);
  }
  if (typeof data !== 'object' || Array.isArray(data)) fail('the details between the --- lines must be "field: value" lines');

  const unknown = Object.keys(data).filter((key) => !ALLOWED.includes(key));
  if (unknown.length) fail(`unknown field "${unknown[0]}". Allowed fields: ${ALLOWED.join(', ')}`);

  const text_ = (key, required) => {
    const value = data[key];
    if (value == null || value === '') {
      if (required) fail(`"${key}" is required`);
      return undefined;
    }
    if (typeof value !== 'string') fail(`"${key}" must be text`);
    return value.trim();
  };
  const list = (key) => {
    const value = data[key];
    if (value == null) return undefined;
    if (!Array.isArray(value)) fail(`"${key}" must be a list`);
    return value;
  };

  const type = text_('type', true);
  if (type !== 'core' && type !== 'contributor') fail('"type" must be core or contributor');

  const projects = list('projects');
  if (projects?.some((p) => typeof p !== 'string')) fail('"projects" must be a list of names, e.g. [AIDA, AI Tutor]');

  const github = text_('github');
  if (github?.includes('/')) fail('"github" should be just your username, not the full link');

  const calendly = text_('calendly');
  if (calendly && !CALENDLY.test(calendly)) {
    fail('"calendly" must be your full event link, e.g. https://calendly.com/janedoe/intro-call');
  }

  const member = {
    slug,
    name: text_('name', true),
    role: text_('role', true),
    type,
    bio: (match[2] || '').trim() || undefined,
    photo: text_('photo'),
    github,
    linkedin: text_('linkedin'),
    calendly,
    projects,
    quote: text_('quote'),
  };
  // Drop empty fields so the result looks like a hand-written entry.
  return Object.fromEntries(Object.entries(member).filter(([, value]) => value !== undefined));
}
