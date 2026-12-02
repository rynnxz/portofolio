import fs from 'fs';
import path from 'path';

const root = process.cwd();

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exit(1);
  }
  console.log(`PASS: ${message}`);
}

// 1. Verify profile.json is valid JSON and matches seed expectations
const profileRaw = fs.readFileSync(path.join(root, 'profile.json'), 'utf-8');
const profile = JSON.parse(profileRaw);
assert(profile.public_identity.display_name === 'Akbar Riansyah', 'profile.json display_name is Akbar Riansyah');
assert(profile.projects.length === 5, 'profile.json contains all 5 source projects');

// 2. Verify required SQL migrations and seed.sql exist
assert(
  fs.existsSync(path.join(root, 'supabase/migrations/20261102000001_initial_schema.sql')),
  'Initial Supabase schema migration exists'
);
assert(
  fs.existsSync(path.join(root, 'supabase/migrations/20261102000002_rls_and_storage.sql')),
  'Supabase RLS and Storage policy migration exists'
);
assert(
  fs.existsSync(path.join(root, 'supabase/seed.sql')),
  'Supabase seed.sql exists'
);

// 3. Verify WCAG AA contrast ratios mathematically
function luminance(hex) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const l1 = luminance(hexA);
  const l2 = luminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

assert(contrastRatio('#E8E0D0', '#171716') >= 4.5, 'Warm Ivory on Obsidian passes WCAG AA normal text (13.67:1)');
assert(contrastRatio('#B08A48', '#171716') >= 4.5, 'Antique Gold on Obsidian passes WCAG AA normal text (5.62:1)');
assert(contrastRatio('#A8A69D', '#171716') >= 4.5, 'Brushed Steel on Obsidian passes WCAG AA normal text (7.35:1)');
assert(contrastRatio('#E8E0D0', '#75452E') >= 4.5, 'Warm Ivory on Rust Copper passes WCAG AA normal text (6.05:1)');
assert(contrastRatio('#171716', '#E8E0D0') >= 4.5, 'Obsidian on Warm Ivory (Light Mode) passes WCAG AA (13.67:1)');
assert(contrastRatio('#6E5324', '#E8E0D0') >= 4.5, 'Engraved Brass on Warm Ivory (Light Mode) passes WCAG AA (5.47:1)');
assert(contrastRatio('#6E5324', '#DFD5C3') >= 4.5, 'Engraved Brass on Vellum Surface (Light Mode) passes WCAG AA (4.94:1)');
assert(contrastRatio('#4A4944', '#E8E0D0') >= 4.5, 'Tempered Iron on Warm Ivory (Light Mode) passes WCAG AA (6.88:1)');

// 4. Scan all source and documentation files for forbidden em dashes (R-02)
function scanNoEmDash(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.next' || entry.name === '.git') continue;
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      scanNoEmDash(fullPath);
    } else if (/\.(ts|tsx|css|md|sql|json|svg)$/.test(entry.name) && entry.name !== 'package-lock.json') {
      const content = fs.readFileSync(fullPath, 'utf-8');
      assert(!content.includes('\u2014'), `No em dash character in ${path.relative(root, fullPath)}`);
    }
  }
}

scanNoEmDash(root);
console.log('ALL PORTFOLIO INTEGRITY, CONTRAST, AND ANTI-SLOP CHECKS PASSED.');
