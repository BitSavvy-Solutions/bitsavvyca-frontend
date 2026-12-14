// npm run check:team — checks every content/team/*.md file without building the whole site.
// The build runs the same checks, so a broken file can never go live.
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { parseMemberFile } from './team-content-plugin.js';

const dir = path.resolve('content/team');
const files = fs.readdirSync(dir).filter((name) => name.endsWith('.md') && !name.startsWith('_'));
let failed = 0;

for (const name of files) {
  try {
    parseMemberFile(fs.readFileSync(path.join(dir, name), 'utf8'), `content/team/${name}`);
    console.log(`ok    ${name}`);
  } catch (error) {
    failed++;
    console.error(`ERROR ${error.message}`);
  }
}

console.log(`\n${files.length - failed} of ${files.length} team files OK.`);
process.exit(failed ? 1 : 0);
