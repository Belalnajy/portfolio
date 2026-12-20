import { pageMetadata } from '../../../lib/metadata';

export const metadata = pageMetadata({
  lang: 'en',
  path: '/blog',
  // A plain-string title here would break the template chain and leave the
  // article pages without the name suffix; the object re-declares it.
  title: {
    absolute: 'Blog | Belal Nagy',
    default: 'Blog | Belal Nagy',
    template: '%s | Belal Nagy',
  },
  description:
    'Client guides and engineering write-ups from shipped projects: choosing between a website and an app, scoping a learning platform, and taking over a live app.',
  shareTitle: 'Blog | Belal Nagy',
  shareDescription:
    'Client guides and engineering write-ups from shipped projects: website or app, learning platforms, and live-app takeovers.',
  card: true,
});

export default function BlogLayout({ children }) {
  return children;
}
