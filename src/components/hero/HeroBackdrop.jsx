/**
 * The hero's atmosphere, in two parts (styles: `.hb-*` in the `v3:hero`
 * block of globals.css).
 *
 * `HeroBackdrop` is the copper light from the top start corner of the
 * section: one gradient.
 *
 * `HeroFloor` is the ground the work stage stands on: a floor that runs back
 * to a horizon, a glow where the two meet, and fog over the distance. It is
 * mounted inside the stage (HeroStage.jsx), not the section, so the horizon
 * always sits behind the screens whatever the layout around them does, and
 * the lines meet under the stage's centre.
 *
 * The floor is a perspective drawing, not a 3D transform: a fan of lines
 * from the vanishing point and cross lines that close up towards it, as a
 * few dozen SVG strokes. A transformed plane big enough to reach a horizon
 * is a texture of several million pixels on a phone; this paints like text
 * and stays sharp at any size. Everything else is a gradient. No image, no
 * blur filter, no script, and the lines take the theme's ink (currentColor),
 * so the light theme gets the same room in daylight.
 */

const WIDTH = 2400;
const HEIGHT = 400;
const CENTRE = WIDTH / 2;

// The fan: lines from the vanishing point to evenly spaced points far below
// the frame, so the floor reads as a ground of equal tiles.
const RAILS = Array.from({ length: 41 }, (_, i) => (i - 20) * 300);
// The cross lines: equal steps of distance, which project to rows that close
// up towards the horizon.
const ROWS = Array.from({ length: 16 }, (_, i) => HEIGHT / (1 + i * 0.42)).filter((y) => y > 26);

export const HeroFloor = () => (
  <div className="hb-floor" aria-hidden="true">
    <svg className="hb-grid" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {RAILS.map((x) => (
          <line key={x} x1={CENTRE} y1="0" x2={CENTRE + x} y2={HEIGHT * 2} vectorEffect="non-scaling-stroke" />
        ))}
        {ROWS.map((y) => (
          <line key={y} x1="0" y1={y.toFixed(1)} x2={WIDTH} y2={y.toFixed(1)} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
    <span className="hb-fog" />
    <span className="hb-horizon" />
  </div>
);

const HeroBackdrop = () => <div className="hb-light" aria-hidden="true" />;

export default HeroBackdrop;
