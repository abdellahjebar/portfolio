// The geometry of a flow diagram (decision 0029): where each box, link and way back goes, in two layouts written at
// full size. A wide one, rows of four read left to right, each row joined to the next by a bend; and a vertical
// one, 264 px wide, that fits a 320 px window even beside a classic 12 px scrollbar. Pure functions, so the rules are tested without a browser.

/** Every position falls on the 4 px base (0007). */
export const unit = 4;
/** Boxes 56 px high, 24 px apart (0029, variant B). */
export const boxHeight = 56;
export const gap = 24;
/** The open chevron at the end of a link, 8 px. */
export const headSize = 8;
/** The way back, dashed 4 and 4. */
export const dash = '4 4';
/** About twelve elements at most in one diagram; beyond that, two diagrams. */
export const maxSteps = 12;
/** The space around the drawing, inside the SVG. */
export const inset = 12;

/** The wide layout: four boxes of 148 px per row. Its full width, 688 px, is where the figure switches layouts. */
export const wideColumns = 4;
export const wideBoxWidth = 148;
export const wideWidth = 2 * inset + wideColumns * wideBoxWidth + (wideColumns - 1) * gap;
const rowGap = 56;

/** The vertical layout: one column of boxes and room on the right for the way back and its label. */
export const verticalBoxWidth = 176;
const verticalGap = 28;
const backReach = 28;
const backLabelRoom = 48;
export const verticalWidth = inset + verticalBoxWidth + backReach + backLabelRoom;

export type Step = { label: string; ref?: string | undefined };

/** A link from a later step back to an earlier one: a failure, a retry. */
export type Back = { from: number; to: number; label: string };

export type Flow = { steps: Step[]; accent?: number | undefined; back?: Back | undefined };

export type Box = { x: number; y: number; width: number; height: number };

export type Layout = {
  width: number;
  height: number;
  boxes: Box[];
  /** Where the text of each box starts and how it is anchored. */
  text: { x: number; anchor: 'middle' | 'start' }[];
  /** One path per link between steps, each ending on the next box. */
  links: string[];
  back?: { path: string; label: { x: number; y: number; anchor: 'middle' | 'start' } };
};

/** Checks a flow before it is drawn; the message names the rule that fails. */
export function checkFlow({ steps, accent, back }: Flow): void {
  if (steps.length < 2) throw new Error('a flow has at least two steps');
  if (steps.length > maxSteps) throw new Error(`a flow has at most ${maxSteps} steps (0029)`);
  if (accent !== undefined && !steps[accent]) throw new Error('the accent names a step');
  if (back) {
    if (!steps[back.from] || !steps[back.to]) throw new Error('the way back joins two steps');
    if (back.to >= back.from) throw new Error('the way back goes to an earlier step');
  }
}

const onGrid = (value: number) => Math.round(value / unit) * unit;

/** Rows of four, read left to right; the end of a row bends down to the start of the next. */
export function wideLayout(flow: Flow): Layout {
  checkFlow(flow);
  const rowStep = boxHeight + rowGap;
  const boxes = flow.steps.map((_, i) => ({
    x: inset + (i % wideColumns) * (wideBoxWidth + gap),
    y: inset + Math.floor(i / wideColumns) * rowStep,
    width: wideBoxWidth,
    height: boxHeight,
  }));
  const links = boxes.slice(1).map((to, i) => {
    const from = boxes[i] as Box;
    if (from.y === to.y) return `M${from.x + from.width} ${from.y + boxHeight / 2}H${to.x}`;
    const middle = from.y + boxHeight + rowGap / 2;
    return `M${from.x + from.width / 2} ${from.y + boxHeight}V${middle}H${to.x + to.width / 2}V${to.y}`;
  });
  const rows = Math.ceil(flow.steps.length / wideColumns);
  const layout: Layout = {
    width: wideWidth,
    height: onGrid(inset + rows * boxHeight + (rows - 1) * rowGap + 36),
    boxes,
    text: boxes.map((b) => ({ x: b.x + b.width / 2, anchor: 'middle' })),
    links,
  };
  if (flow.back) {
    const from = boxes[flow.back.from] as Box;
    const to = boxes[flow.back.to] as Box;
    if (from.y !== to.y) throw new Error('in the wide layout, the way back stays on one row');
    const below = from.y + boxHeight + gap;
    layout.back = {
      path: `M${from.x + from.width / 2} ${from.y + boxHeight}V${below}H${to.x + to.width / 2}V${to.y + boxHeight}`,
      label: { x: (from.x + to.x + to.width) / 2, y: below - 6, anchor: 'middle' },
    };
  }
  return layout;
}

/** One column; the way back runs on the right. */
export function verticalLayout(flow: Flow): Layout {
  checkFlow(flow);
  const boxes = flow.steps.map((_, i) => ({
    x: inset,
    y: inset + i * (boxHeight + verticalGap),
    width: verticalBoxWidth,
    height: boxHeight,
  }));
  const links = boxes.slice(1).map((to, i) => {
    const from = boxes[i] as Box;
    return `M${from.x + from.width / 2} ${from.y + boxHeight}V${to.y}`;
  });
  const last = boxes[boxes.length - 1] as Box;
  const layout: Layout = {
    width: verticalWidth,
    height: last.y + boxHeight + inset,
    boxes,
    text: boxes.map((b) => ({ x: b.x + 16, anchor: 'start' })),
    links,
  };
  if (flow.back) {
    const from = boxes[flow.back.from] as Box;
    const to = boxes[flow.back.to] as Box;
    const right = from.x + from.width + backReach;
    layout.back = {
      path: `M${from.x + from.width} ${from.y + boxHeight / 2}H${right}V${to.y + boxHeight / 2}H${to.x + to.width}`,
      label: { x: right + 8, y: (from.y + to.y + boxHeight) / 2, anchor: 'start' },
    };
  }
  return layout;
}
