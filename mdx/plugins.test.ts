// @vitest-environment node
// The two plugins of the article pipeline (0024), run through the MDX compiler as the build runs them.
import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import rehypeSidenotes from './rehype-sidenotes.mjs';
import remarkClosedVocabulary from './remark-closed-vocabulary.mjs';

const build = (source: string) =>
  compile(source, {
    remarkPlugins: [remarkGfm, remarkClosedVocabulary],
    rehypePlugins: [rehypeSidenotes],
    jsx: true,
  }).then(String);

describe('closed vocabulary', () => {
  it('accepts Markdown and a figure in each of its three widths', async () => {
    for (const size of ['column', 'wide', 'full']) {
      await expect(build(`Text.\n\n<Figure size="${size}" src={x} alt="y" />`)).resolves.toContain(
        'Figure',
      );
    }
  });

  it('refuses a fourth width, with the line', async () => {
    await expect(build('Text.\n\n<Figure size="huge" src={x} alt="y" />')).rejects.toMatchObject({
      line: 3,
      reason: '<Figure size> must be one of column, wide, full, got "huge".',
    });
  });

  it('refuses a figure without a width', async () => {
    await expect(build('<Figure src={x} alt="y" />')).rejects.toThrow(/got undefined/);
  });

  it('refuses a component outside the vocabulary', async () => {
    await expect(build('<Gallery />')).rejects.toThrow(
      /<Gallery> is not in the article vocabulary/,
    );
  });

  it('refuses raw HTML', async () => {
    await expect(build('<div>raw</div>')).rejects.toThrow(/<div> is not allowed in an article/);
  });
});

describe('notes beside their paragraph', () => {
  it('moves each note after the paragraph that calls it and removes the list at the end', async () => {
    const out = await build(
      'One.[^a]\n\nTwo.\n\nThree.[^b]\n\n[^a]: First note.\n[^b]: Second note.',
    );
    expect(out).not.toContain('data-footnotes');
    const one = out.indexOf('One.');
    const first = out.indexOf('First note.');
    const two = out.indexOf('Two.');
    const three = out.indexOf('Three.');
    const second = out.indexOf('Second note.');
    expect(one).toBeLessThan(first);
    expect(first).toBeLessThan(two);
    expect(three).toBeLessThan(second);
    expect(out).toContain('"with-note"');
    expect(out).toContain('"note-number"');
  });

  it('keeps the link from the reference to its note, without the back link', async () => {
    const out = await build('One.[^a]\n\n[^a]: First note.');
    expect(out).toMatch(/href="#user-content-fn-a"/);
    expect(out).toMatch(/id="user-content-fn-a"/);
    expect(out).not.toContain('dataFootnoteBackref');
  });

  it('stops on a note that is called but not written, or written but not called', async () => {
    await expect(build('One.[^a]\n\nTwo.')).rejects.toThrow(/\[\^a\] is called but not written/);
    await expect(build('One.\n\n[^b]: Other.')).rejects.toThrow(
      /\[\^b\] is written but never called/,
    );
  });
});
