import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, resolve, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const wiki = resolve(root, 'agent-docs');
const errors = [];
const display = (file) => relative(root, file).split(sep).join('/');

function markdownFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      // Keep imported source kits out of the wiki scan.
      return directory === resolve(wiki, 'external') ? [] : markdownFiles(file);
    }

    return entry.name.endsWith('.md') ? [file] : [];
  });
}

function withoutFences(text) {
  return text.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, '');
}

function links(text) {
  const matches = withoutFences(text).matchAll(
    /\[[^\]\n]*\]\((<[^>]+>|[^\s)]+)(?:\s+"[^"]*")?\)/g,
  );
  return [...matches].map((match) => match[1].replace(/^<|>$/g, ''));
}

function headings(text) {
  const counts = new Map();
  const anchors = new Set();
  for (const match of withoutFences(text).matchAll(/^#{1,6}\s+(.+?)\s*#*$/gm)) {
    const base = match[1]
      .toLowerCase()
      .replace(/<[^>]*>/g, '')
      .replace(/[^\p{L}\p{N}\p{M}_\-\s]/gu, '')
      .replace(/\s/g, '-');
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    anchors.add(count ? `${base}-${count}` : base);
  }
  return anchors;
}

const pages = markdownFiles(wiki);
const targetsByPage = new Map();
for (const file of [...pages, resolve(root, 'AGENTS.md'), resolve(root, 'README.md')]) {
  const targets = new Set();
  for (const link of links(readFileSync(file, 'utf8'))) {
    if (/^[a-z][a-z\d+.-]*:/i.test(link) || link.startsWith('//')) {
      continue;
    }

    const [path, anchor] = link.split('#');
    let target;
    try {
      target = path ? resolve(dirname(file), decodeURIComponent(path)) : file;
    } catch {
      errors.push(`${display(file)}: invalid link ${link}`);
      continue;
    }
    if (!existsSync(target)) {
      errors.push(`${display(file)}: missing target ${link}`);
      continue;
    }
    targets.add(target);
    if (anchor && extname(target) === '.md' && statSync(target).isFile()) {
      let decoded;
      try {
        decoded = decodeURIComponent(anchor);
      } catch {
        decoded = anchor;
      }
      if (!headings(readFileSync(target, 'utf8')).has(decoded)) {
        errors.push(`${display(file)}: missing heading ${link}`);
      }
    }
  }
  targetsByPage.set(file, targets);
}

const index = resolve(wiki, 'index.md');
const indexed = targetsByPage.get(index) ?? new Set();
for (const page of pages) {
  if (page !== index && !indexed.has(page)) {
    errors.push(`${display(page)}: page is not listed in agent-docs/index.md`);
  }
  if (
    page !== index &&
    ![...targetsByPage.get(page)].some((target) => target.startsWith(wiki + sep))
  ) {
    errors.push(`${display(page)}: add a link to another wiki page`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(
    `Documentation check passed: ${pages.length} wiki pages, local links/anchors and index coverage.`,
  );
}
