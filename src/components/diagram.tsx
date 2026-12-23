// A flow diagram (decision 0029), drawn at build as inline SVG so it reads the tokens and follows the dark theme.
// Both layouts are written at full size; the figure shows the wide one when its own width holds it and the vertical
// one below, never a scaled copy. Under the caption, the same content as text, open to everyone.
// The geometry and the text are in pixels: they are measured against each other, so text set larger by the reader
// would leave its box; the text description is the version that follows the reader's size.
import figureStyles from './figure.module.css';
import styles from './diagram.module.css';
import {
  dash,
  headSize,
  verticalLayout,
  wideLayout,
  type Back,
  type Flow,
  type Layout,
  type Step,
} from './diagram-layout';

type Props = {
  /** Unique on the page: it prefixes the ids the SVG refers to. */
  id: string;
  title: string;
  description: string;
  steps: Step[];
  accent?: number | undefined;
  back?: (Back & { text: string }) | undefined;
  caption: string;
  /** The words that open the text description. */
  textLabel: string;
};

function Drawing({
  id,
  layout,
  flow,
  title,
  description,
}: {
  id: string;
  layout: Layout;
  flow: Flow;
  title: string;
  description: string;
}) {
  const head = (markerId: string, className: string) => (
    <marker
      id={markerId}
      viewBox={`0 0 ${headSize} ${headSize}`}
      refX={headSize - 0.5}
      refY={headSize / 2}
      markerWidth={headSize}
      markerHeight={headSize}
      markerUnits="userSpaceOnUse"
      orient="auto-start-reverse"
    >
      <path
        className={className}
        d={`M0.5 0.5L${headSize - 0.5} ${headSize / 2}L0.5 ${headSize - 0.5}`}
      />
    </marker>
  );
  return (
    <svg
      className={styles.svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      width={layout.width}
      height={layout.height}
      role="img"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-description`}>{description}</desc>
      <defs>
        {head(`${id}-head`, styles.head ?? '')}
        {head(`${id}-head-accent`, styles.headAccent ?? '')}
      </defs>
      {layout.boxes.map((box, i) => {
        const step = flow.steps[i] as Step;
        const text = layout.text[i] as Layout['text'][number];
        const middle = box.y + box.height / 2;
        return (
          <g key={step.label}>
            <rect
              className={i === flow.accent ? `${styles.box} ${styles.accent}` : styles.box}
              x={box.x + 0.5}
              y={box.y + 0.5}
              width={box.width - 1}
              height={box.height - 1}
            />
            <text
              className={styles.label}
              x={text.x}
              y={step.ref ? middle - 8 : middle}
              textAnchor={text.anchor}
              dominantBaseline="central"
            >
              {step.label}
            </text>
            {step.ref ? (
              <text
                className={styles.ref}
                x={text.x}
                y={middle + 10}
                textAnchor={text.anchor}
                dominantBaseline="central"
              >
                {step.ref}
              </text>
            ) : null}
          </g>
        );
      })}
      {layout.links.map((d) => (
        <path key={d} className={styles.link} d={d} markerEnd={`url(#${id}-head)`} />
      ))}
      {layout.back && flow.back ? (
        <>
          <path
            className={styles.back}
            d={layout.back.path}
            strokeDasharray={dash}
            markerEnd={`url(#${id}-head-accent)`}
          />
          <text
            className={styles.backLabel}
            x={layout.back.label.x}
            y={layout.back.label.y}
            textAnchor={layout.back.label.anchor}
            dominantBaseline={layout.back.label.anchor === 'start' ? 'central' : 'auto'}
          >
            {flow.back.label}
          </text>
        </>
      ) : null}
    </svg>
  );
}

export function Diagram({
  id,
  title,
  description,
  steps,
  accent,
  back,
  caption,
  textLabel,
}: Props) {
  const flow: Flow = { steps, accent, back };
  return (
    <figure className={styles.figure} data-size="wide">
      <div className={styles.wide}>
        <Drawing
          id={`${id}-wide`}
          layout={wideLayout(flow)}
          flow={flow}
          title={title}
          description={description}
        />
      </div>
      <div className={styles.vertical}>
        <Drawing
          id={`${id}-vertical`}
          layout={verticalLayout(flow)}
          flow={flow}
          title={title}
          description={description}
        />
      </div>
      <figcaption className={figureStyles.caption}>{caption}</figcaption>
      <details className={styles.text}>
        <summary>{textLabel}</summary>
        <ol>
          {steps.map((step) => (
            <li key={step.label}>
              {step.label}
              {step.ref ? ` (${step.ref})` : ''}
            </li>
          ))}
        </ol>
        {back ? <p>{back.text}</p> : null}
      </details>
    </figure>
  );
}
