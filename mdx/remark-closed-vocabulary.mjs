// The closed vocabulary of an article (decision 0023, 0024). An article may use only the components listed here,
// and a figure only in one of its three widths. Anything else stops the build with the file and the line.

const components = {
  Figure: { size: ['column', 'wide', 'full'] },
};

function walk(node, visit) {
  visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}

export default function remarkClosedVocabulary() {
  return (tree, file) => {
    // Notes (0024): GFM leaves a call without its note as plain text, and drops a note nobody calls.
    const called = new Set();
    walk(tree, (node) => {
      if (node.type === 'footnoteReference') called.add(node.identifier);
      if (node.type === 'text') {
        const orphan = /\[\^([^\]\s]+)\]/.exec(node.value);
        if (orphan) file.fail(`Note [^${orphan[1]}] is called but not written.`, node);
      }
    });
    walk(tree, (node) => {
      if (node.type === 'footnoteDefinition' && !called.has(node.identifier)) {
        file.fail(`Note [^${node.label ?? node.identifier}] is written but never called.`, node);
      }
    });
    walk(tree, (node) => {
      if (node.type !== 'mdxJsxFlowElement' && node.type !== 'mdxJsxTextElement') return;
      if (!node.name || !/^[A-Z]/.test(node.name)) {
        file.fail(
          `<${node.name ?? ''}> is not allowed in an article: use Markdown or a listed component.`,
          node,
        );
      }
      const rules = components[node.name];
      if (!rules)
        file.fail(
          `<${node.name}> is not in the article vocabulary (${Object.keys(components).join(', ')}).`,
          node,
        );
      for (const [name, allowed] of Object.entries(rules)) {
        const attribute = node.attributes.find(
          (a) => a.type === 'mdxJsxAttribute' && a.name === name,
        );
        const value = typeof attribute?.value === 'string' ? attribute.value : undefined;
        if (!allowed.includes(value)) {
          file.fail(
            `<${node.name} ${name}> must be one of ${allowed.join(', ')}, got ${JSON.stringify(value)}.`,
            node,
          );
        }
      }
    });
  };
}
