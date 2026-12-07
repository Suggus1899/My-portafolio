import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const LOCALES = ['en', 'es', 'fr', 'it'];

function flattenKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (Array.isArray(v)) {
      keys.push(`${next}[len=${v.length}]`);
      v.forEach((item, idx) => {
        if (item && typeof item === 'object') {
          keys.push(...flattenKeys(item, `${next}[${idx}]`));
        }
      });
    } else if (v && typeof v === 'object') {
      keys.push(...flattenKeys(v, next));
    } else {
      keys.push(next);
    }
  }
  return keys;
}

test('all locale message files stay in sync with es.json', () => {
  const messages = Object.fromEntries(
    LOCALES.map((locale) => [
      locale,
      JSON.parse(fs.readFileSync(path.join(ROOT, 'messages', `${locale}.json`), 'utf8')),
    ])
  );
  const baseKeys = new Set(flattenKeys(messages.es));

  for (const locale of LOCALES) {
    const curKeys = new Set(flattenKeys(messages[locale]));
    const missing = [...baseKeys].filter((k) => !curKeys.has(k));
    const extra = [...curKeys].filter((k) => !baseKeys.has(k));
    assert.deepEqual(missing, [], `${locale}.json is missing keys`);
    assert.deepEqual(extra, [], `${locale}.json has extra keys`);
  }
});

test('all repos exist in every locale Projects.items', () => {
  const repos = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/repos.json'), 'utf8'));
  const repoIds = repos.map((r) => r.id).sort();

  for (const locale of LOCALES) {
    const messages = JSON.parse(fs.readFileSync(path.join(ROOT, 'messages', `${locale}.json`), 'utf8'));
    const itemIds = Object.keys(messages.Projects.items).sort();
    assert.deepEqual(itemIds, repoIds, `Projects.items mismatch in ${locale}.json`);
  }
});

test('skills.ts and SkillIcon.tsx stay in 1:1 sync', () => {
  const skillsSrc = fs.readFileSync(path.join(ROOT, 'src/data/skills.ts'), 'utf8');
  const iconSrc = fs.readFileSync(path.join(ROOT, 'src/components/SkillIcon.tsx'), 'utf8');

  const skillNames = [...skillsSrc.matchAll(/name:\s*'([^']+)'/g)].map((m) => m[1]);
  const iconCases = [...iconSrc.matchAll(/case '([^']+)':/g)].map((m) => m[1]);

  const missingIcons = skillNames.filter((s) => !iconCases.includes(s));
  const unusedIcons = iconCases.filter((c) => !skillNames.includes(c));

  assert.deepEqual(missingIcons, [], 'Skills missing icon cases');
  assert.deepEqual(unusedIcons, [], 'Unused icon cases in SkillIcon.tsx');
});

test('referenced public assets and featured blog slug exist', () => {
  const expectedPublicFiles = [
    'curriculum-en.pdf',
    'curriculum-es.pdf',
    'curriculum-fr.pdf',
    'curriculum-it.pdf',
    'og-image.png',
    'profile-photo.png',
    'profile-photo-placeholder.svg',
    'flags/us.svg',
    'flags/es.svg',
    'flags/fr.svg',
    'flags/it.svg',
  ];

  for (const file of expectedPublicFiles) {
    assert.equal(fs.existsSync(path.join(ROOT, 'public', file)), true, `Missing public/${file}`);
  }

  const blogSrc = fs.readFileSync(path.join(ROOT, 'src/data/blogPosts.ts'), 'utf8');
  assert.match(blogSrc, /slug:\s*'caso-de-estudio-logmaster'/);

  const heroSrc = fs.readFileSync(path.join(ROOT, 'src/components/HeroSection.tsx'), 'utf8');
  assert.doesNotMatch(heroSrc, /grid-cols-\[[^\]]*,[^\]]*\]/);

  const schemaSrc = fs.readFileSync(path.join(ROOT, 'src/components/SchemaOrg.tsx'), 'utf8');
  assert.match(schemaSrc, /\\\\u003c/);
});
