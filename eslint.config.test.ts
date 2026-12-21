// @vitest-environment node
// Proves that the import rules of decision 0016 reject what they should, and only that.
// It runs the project's real ESLint configuration on files written under src/ for the duration of one
// test, and always removes them.
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';

const root = dirname(fileURLToPath(import.meta.url));
const eslint = new ESLint({ cwd: root });

type Finding = { rule: string | null; message: string };

// import/no-cycle reads the file graph from disk, so even a one-file case is written to disk.
const lint = (file: string, code: string) => lintFiles({ [file]: code }, file);

async function lintFiles(files: Record<string, string>, target: string): Promise<Finding[]> {
  const created: string[] = [];
  try {
    for (const [file, code] of Object.entries(files)) {
      const path = join(root, file);
      let dir = dirname(path);
      const missing: string[] = [];
      while (!existsSync(dir)) {
        missing.unshift(dir);
        dir = dirname(dir);
      }
      for (const d of missing) {
        mkdirSync(d);
        created.push(d);
      }
      writeFileSync(path, code);
      created.push(path);
    }
    const [result] = await eslint.lintFiles([join(root, target)]);
    return (result?.messages ?? []).map((m) => ({ rule: m.ruleId, message: m.message }));
  } finally {
    for (const path of created.reverse()) rmSync(path, { recursive: true, force: true });
  }
}

const rules = (findings: Finding[]) => findings.map((f) => f.rule);

// The first case also loads ESLint, its plugins and the TypeScript parser, which can take longer than the
// default 5 s when the machine is busy.
describe('import layers (0016)', { timeout: 30_000 }, () => {
  it('lets a page import lib', async () => {
    const findings = await lint(
      'src/app/__layers__/page.tsx',
      "import { locales } from '@/lib/i18n';\nexport const count = locales.length;\n",
    );
    expect(rules(findings)).not.toContain('boundaries/dependencies');
  });

  it('rejects components importing app', async () => {
    const findings = await lint(
      'src/components/__layers__.tsx',
      "import Page from '@/app/[lang]/page';\nexport const page = Page;\n",
    );
    expect(rules(findings)).toContain('boundaries/dependencies');
  });

  it('rejects lib importing content', async () => {
    const findings = await lint(
      'src/lib/__layers__.ts',
      "import { fr } from '@/content/fr';\nexport const text = fr;\n",
    );
    expect(rules(findings)).toContain('boundaries/dependencies');
  });

  it('rejects a section importing another section', async () => {
    const findings = await lintFiles(
      {
        'src/sections/__layers-a__/a.tsx':
          "import { b } from '@/sections/__layers-b__/b';\nexport const a = b;\n",
        'src/sections/__layers-b__/b.tsx': 'export const b = 1;\n',
      },
      'src/sections/__layers-a__/a.tsx',
    );
    expect(rules(findings)).toContain('boundaries/dependencies');
  });

  it('rejects a file that belongs to no layer', async () => {
    const findings = await lint('src/__layers__.ts', 'export const x = 1;\n');
    expect(rules(findings)).toContain('boundaries/no-unknown-files');
  });

  it('rejects an import cycle', async () => {
    const findings = await lintFiles(
      {
        'src/lib/__cycle-a__.ts':
          "import { b } from './__cycle-b__';\nexport const a = (): number => b() + 1;\n",
        'src/lib/__cycle-b__.ts':
          "import { a } from './__cycle-a__';\nexport const b = (): number => a() - 1;\n",
      },
      'src/lib/__cycle-a__.ts',
    );
    expect(rules(findings)).toContain('import/no-cycle');
  });

  it("rejects 'use client' outside components", async () => {
    const findings = await lint(
      'src/sections/__layers__/header.tsx',
      "'use client';\nexport function Header() {\n  return null;\n}\n",
    );
    expect(rules(findings)).toContain('no-restricted-syntax');
  });

  it("allows 'use client' in components", async () => {
    const findings = await lint(
      'src/components/__layers__.tsx',
      "'use client';\nexport function Toggle() {\n  return null;\n}\n",
    );
    expect(rules(findings)).not.toContain('no-restricted-syntax');
  });
});
