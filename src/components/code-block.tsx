// A code block of an article (code block A, decision 0024): highlighted at build time by Shiki, in the GitHub light
// and dark themes, on the paper with a 1 px rule. It scrolls sideways inside itself and can be reached with the
// keyboard. No script: the colours are in the HTML, and the theme follows the system through CSS.
import { isValidElement, type ComponentProps } from 'react';
import { codeToHtml } from 'shiki';
import styles from './code-block.module.css';

type CodeProps = { className?: string; children?: unknown };

export async function CodeBlock({ children }: ComponentProps<'pre'>) {
  if (!isValidElement<CodeProps>(children)) return <pre className={styles.plain}>{children}</pre>;
  const language = children.props.className?.replace(/^language-/, '') ?? 'text';
  const code = String(children.props.children ?? '').replace(/\n$/, '');
  const html = await codeToHtml(code, {
    lang: language,
    themes: { light: 'github-light-default', dark: 'github-dark-default' },
    defaultColor: false,
    transformers: [
      {
        pre(node) {
          node.properties.tabindex = '0';
          node.properties.dir = 'ltr';
          node.properties.role = 'region';
          node.properties['aria-label'] = `Code (${language})`;
        },
      },
    ],
  });
  return <div className={styles.code} dangerouslySetInnerHTML={{ __html: html }} />;
}
