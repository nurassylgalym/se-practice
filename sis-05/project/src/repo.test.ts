import { describe, test, expect } from 'vitest';
import gitignore from '../.gitignore?raw';

// gitignore semantics that matter here: the last matching line wins, "!" re-includes, "*" matches inside one name
function isIgnored(name: string): boolean {
  let ignored = false;
  for (const raw of gitignore.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const negated = line.startsWith('!');
    const glob = negated ? line.slice(1) : line;
    const re = new RegExp('^' + glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '$');
    if (re.test(name)) ignored = !negated;
  }
  return ignored;
}

describe('R1 secrets files stay out of git', () => {
  test.each(['.env', '.env.local', '.env.production', '.env.development', '.env.staging'])(
    'R1 %s is git-ignored',
    (name) => expect(isIgnored(name)).toBe(true),
  );
  test('R1 .env.example is not ignored, so the variable names can be shared', () => {
    expect(isIgnored('.env.example')).toBe(false);
  });
});
