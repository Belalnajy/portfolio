import { useLayoutEffect, useRef, useState } from 'react';
import { IconContext } from 'react-icons/lib';

// Tells React the element's content is not its to manage: on hydration it
// leaves whatever the server put inside untouched.
const AS_SERVED = { __html: '' };

/**
 * Stand-ins for an icon pack, for the browser (see scripts/icons.mjs).
 *
 * The server renders the real react-icons component, so every icon is
 * already in the HTML, path and all. Hydrating it with the real component
 * means shipping that path again in the JavaScript. A stand-in hydrates the
 * same <svg> element with the same classes, style and attributes, and
 * leaves its content exactly as the server wrote it.
 *
 * The real icons (`load`, a chunk of their own) start downloading as soon as
 * this module runs, alongside hydration, for everything drawn in the browser
 * afterwards: a menu or a sheet that opens, an icon that swaps with state.
 * Once they have arrived a newly mounted icon simply is the real component.
 * One mounted in the short time before that (its <svg> has nothing in it:
 * it was not in the server's HTML) draws itself when they do.
 */
export const createPack = (load) => {
  let icons = null;
  let pending = null;
  const whenLoaded = () => {
    pending ??= load().then(
      (module) => {
        icons = module;
        return module;
      },
      (error) => {
        // Offline, or a deploy changed the chunk: try again at the next ask.
        pending = null;
        throw error;
      },
    );
    return pending;
  };
  if (typeof window !== 'undefined') whenLoaded().catch(() => {});

  return (name) => {
    const StaticIcon = (props) => {
      const [Real, setReal] = useState(() => icons?.[name] ?? null);
      const element = useRef(null);
      useLayoutEffect(() => {
        // Already the real icon, or hydrated over the server's drawing.
        if (Real || element.current?.firstChild) return undefined;
        let live = true;
        whenLoaded().then(
          (module) => {
            if (live) setReal(() => module[name]);
          },
          () => {},
        );
        return () => {
          live = false;
        };
      }, [Real]);

      if (Real) return <Real {...props} />;
      return (
        <IconContext.Consumer>
          {(conf) => {
            // What IconBase (react-icons/lib/iconBase) computes from the
            // props and the context; the icon's own attributes (viewBox,
            // fill, stroke) are in the server's markup already.
            const { attr, size, title: _title, color, className, style, children: _children, ...svgProps } = props;
            const computedSize = size || conf.size || '1em';
            return (
              <svg
                ref={element}
                {...conf.attr}
                {...attr}
                {...svgProps}
                className={[conf.className, className].filter(Boolean).join(' ') || undefined}
                style={{ color: color || conf.color, ...conf.style, ...style }}
                height={computedSize}
                width={computedSize}
                suppressHydrationWarning
                dangerouslySetInnerHTML={AS_SERVED}
              />
            );
          }}
        </IconContext.Consumer>
      );
    };
    StaticIcon.displayName = name;
    return StaticIcon;
  };
};
