import { IconContext } from 'react-icons/lib';

/**
 * An icon drawn from an image file: the <svg> react-icons would render (the
 * same attributes, the same IconContext defaults, the same props, so every
 * class and size written for the icon still applies), but empty. The file is
 * the element's CSS mask and the current text colour shows through it
 * (`.mask-icon` in globals.css), which is how the icon keeps following
 * `color` as an inline path filled with currentColor did.
 * See scripts/icons.mjs.
 *
 * `attr` is what the icon's own data puts on the <svg> (its viewBox, role).
 * The order below is IconBase's (react-icons/lib/iconBase), so a prop or a
 * context default overrides exactly what it overrode before (an `attr` prop
 * replaces the icon's own, as it does there).
 */
export const maskIcon = (file, name, attr) => {
  const mask = `url(${file})`;
  const render = (props, conf) => {
    const { attr: ownAttr, size, title, color, className, style, children, ...svgProps } = props;
    const computedSize = size || conf.size || '1em';
    const classes = ['mask-icon', conf.className, className].filter(Boolean).join(' ');
    return (
      <svg
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        {...conf.attr}
        {...(ownAttr ?? attr)}
        {...svgProps}
        className={classes}
        style={{ color: color || conf.color, ...conf.style, ...style, '--mask-icon': mask }}
        height={computedSize}
        width={computedSize}
        xmlns="http://www.w3.org/2000/svg"
      >
        {title && <title>{title}</title>}
        {children}
      </svg>
    );
  };
  const MaskIcon = (props) => <IconContext.Consumer>{(conf) => render(props, conf)}</IconContext.Consumer>;
  MaskIcon.displayName = name;
  return MaskIcon;
};
