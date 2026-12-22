// Notes beside the text (decision 0023). The author writes ordinary footnotes ([^1]); this plugin moves each note
// next to the paragraph that calls it, as an aside, and removes the list at the end. The article's styles put the
// aside in the right margin from 80rem and under its paragraph below that.

const isElement = (node, tag) => node?.type === 'element' && (!tag || node.tagName === tag);

function walk(node, visit) {
  visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}

/** The footnote references inside a node, in reading order. */
function references(node) {
  const found = [];
  walk(node, (n) => {
    if (isElement(n, 'a') && n.properties?.dataFootnoteRef !== undefined) found.push(n);
  });
  return found;
}

/** The note's content without the back link that GFM adds. */
function noteContent(item) {
  const blocks = item.children.filter((c) => isElement(c));
  const inline = blocks.length === 1 && isElement(blocks[0], 'p') ? blocks[0].children : blocks;
  return inline.filter(
    (c) => !(isElement(c, 'a') && c.properties?.dataFootnoteBackref !== undefined),
  );
}

export default function rehypeSidenotes() {
  return (tree, file) => {
    const index = tree.children.findIndex(
      (c) => isElement(c, 'section') && c.properties?.dataFootnotes !== undefined,
    );
    if (index === -1) return;
    const section = tree.children[index];
    tree.children.splice(index, 1);

    const notes = new Map();
    walk(section, (n) => {
      if (isElement(n, 'li') && typeof n.properties?.id === 'string') notes.set(n.properties.id, n);
    });

    tree.children = tree.children.flatMap((block) => {
      if (!isElement(block)) return [block];
      const refs = references(block);
      if (refs.length === 0) return [block];
      const asides = refs.map((ref) => {
        const id = String(ref.properties.href).slice(1);
        const item = notes.get(id);
        if (!item) file.fail(`Note ${id} is called but not written.`, ref);
        delete ref.properties.ariaDescribedBy;
        const number = ref.children.map((c) => c.value ?? '').join('');
        return {
          type: 'element',
          tagName: 'aside',
          properties: { id, className: ['note'] },
          children: [
            {
              type: 'element',
              tagName: 'span',
              properties: { className: ['note-number'] },
              children: [{ type: 'text', value: number }],
            },
            { type: 'text', value: ' ' },
            ...noteContent(item),
          ],
        };
      });
      return [
        {
          type: 'element',
          tagName: 'div',
          properties: { className: ['with-note'] },
          children: [block, ...asides],
        },
      ];
    });
  };
}
