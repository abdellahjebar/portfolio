// The rules of decision 0029 for a flow diagram, checked on its geometry.
import { describe, expect, it } from 'vitest';
import {
  boxHeight,
  checkFlow,
  gap,
  maxSteps,
  unit,
  verticalLayout,
  verticalWidth,
  wideLayout,
  wideWidth,
  type Flow,
  type Layout,
} from './diagram-layout';

const steps = (n: number) => Array.from({ length: n }, (_, i) => ({ label: `Step ${i + 1}` }));
const flow: Flow = { steps: steps(8), accent: 4, back: { from: 6, to: 5, label: 'fails' } };

const numbers = (path: string) => (path.match(/-?[\d.]+/g) ?? []).map(Number);

function expectOnGrid(layout: Layout) {
  for (const box of layout.boxes) {
    for (const value of [box.x, box.y, box.width, box.height]) expect(value % unit).toBe(0);
  }
  expect(layout.width % unit).toBe(0);
  expect(layout.height % unit).toBe(0);
}

function expectInside(layout: Layout) {
  for (const box of layout.boxes) {
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(layout.width);
    expect(box.y + box.height).toBeLessThanOrEqual(layout.height);
  }
  for (const path of [...layout.links, layout.back?.path ?? '']) {
    const values = numbers(path);
    for (const value of values) expect(value).toBeGreaterThanOrEqual(0);
  }
}

describe('the wide layout', () => {
  const layout = wideLayout(flow);

  it('is 688 px wide, rows of four boxes 56 px high, 24 px apart, on the 4 px grid', () => {
    expect(layout.width).toBe(688);
    expect(wideWidth).toBe(688);
    expect(layout.boxes.every((box) => box.height === boxHeight)).toBe(true);
    expect(layout.boxes.map((box) => box.y)).toEqual([12, 12, 12, 12, 124, 124, 124, 124]);
    const [first, second] = layout.boxes;
    expect((second?.x ?? 0) - ((first?.x ?? 0) + (first?.width ?? 0))).toBe(gap);
    expectOnGrid(layout);
    expectInside(layout);
  });

  it('draws one link between each pair of steps, the row change as a bend', () => {
    expect(layout.links).toHaveLength(7);
    expect(layout.links[3]).toMatch(/V.*H.*V/);
    expect(layout.links[0]).toMatch(/^M[\d.]+ [\d.]+H[\d.]+$/);
  });

  it('runs the way back under its row, and refuses one across rows', () => {
    expect(layout.back?.path).toBeDefined();
    expect(() => wideLayout({ steps: steps(8), back: { from: 6, to: 1, label: 'x' } })).toThrow(
      /one row/,
    );
  });
});

describe('the vertical layout', () => {
  const layout = verticalLayout(flow);

  it('is 264 px wide, so it fits a 320 px window with its margins and a 12 px scrollbar', () => {
    expect(layout.width).toBe(264);
    expect(verticalWidth).toBe(264);
    expect(layout.width).toBeLessThanOrEqual(320 - 2 * 20 - 12);
    expectOnGrid(layout);
    expectInside(layout);
  });

  it('stacks the boxes in order, the way back on the right', () => {
    const ys = layout.boxes.map((box) => box.y);
    expect([...ys].sort((a, b) => a - b)).toEqual(ys);
    const right = Math.max(...layout.boxes.map((box) => box.x + box.width));
    expect(Math.max(...numbers(layout.back?.path ?? ''))).toBeGreaterThan(right);
    expect(layout.back?.label.x ?? 0).toBeLessThan(layout.width);
  });
});

describe('a flow', () => {
  it('has between two and twelve steps', () => {
    expect(() => checkFlow({ steps: steps(1) })).toThrow(/at least two/);
    expect(() => checkFlow({ steps: steps(maxSteps + 1) })).toThrow(/at most 12/);
    expect(() => checkFlow({ steps: steps(maxSteps) })).not.toThrow();
  });

  it('names a real step as its accent, and goes back to an earlier step only', () => {
    expect(() => checkFlow({ steps: steps(3), accent: 3 })).toThrow(/accent/);
    expect(() => checkFlow({ steps: steps(3), back: { from: 1, to: 2, label: 'x' } })).toThrow(
      /earlier/,
    );
    expect(() => checkFlow({ steps: steps(3), back: { from: 5, to: 0, label: 'x' } })).toThrow(
      /two steps/,
    );
  });

  it('gives the same drawing every time', () => {
    expect(wideLayout(flow)).toEqual(wideLayout(flow));
    expect(verticalLayout(flow)).toEqual(verticalLayout(flow));
  });
});
