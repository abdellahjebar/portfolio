// The components an article may use (decisions 0023, 0024). remark-closed-vocabulary refuses any other at build time.
// Both are Server Components: an article adds no JavaScript to its page.
import type { MDXComponents } from 'mdx/types';
import { CodeBlock } from '@/components/code-block';
import { Figure } from '@/components/figure';

const components: MDXComponents = { pre: CodeBlock, Figure };

export function useMDXComponents(): MDXComponents {
  return components;
}
