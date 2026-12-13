'use client';
import { Activity, Children } from 'react';

/**
 * Hydrates its children one after another instead of all at once.
 *
 * A page is one React tree, so by default it is hydrated in one pass and
 * committed in one go: every section's effects run together, and whatever
 * they set (a measured size, "now", a mounted flag) re-renders together too.
 * On the home page that was one uninterruptible task of about 60 ms on a
 * fast laptop, several times that on a phone, right when the visitor first
 * tries to scroll.
 *
 * React hydrates an <Activity> boundary separately from what is around it,
 * and a boundary inside another only after its parent. So each child here
 * shares a boundary with the rest of the list: the first section hydrates
 * and commits, then the second, and so on down the page, each in its own
 * short task with the browser free in between. A boundary a visitor
 * interacts with is hydrated first, by React itself.
 *
 * <Activity>, not <Suspense>: the server writes an Activity's content where
 * it stands, always. A Suspense boundary over about 12 KB of HTML is moved
 * to the end of the document and put in place by a script, which would
 * leave the page without its sections for a reader with no JavaScript.
 * Nothing is lazy and nothing is ever hidden: the boundaries are always
 * `visible`, and are only comment nodes in the HTML, so the children are
 * still siblings for CSS and for the layout around them.
 */
const HydrationChain = ({ children }) =>
  Children.toArray(children).reduceRight(
    (rest, child) => (
      <Activity mode="visible">
        {child}
        {rest}
      </Activity>
    ),
    null,
  );

export default HydrationChain;
