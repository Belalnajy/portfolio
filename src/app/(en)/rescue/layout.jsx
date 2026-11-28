import { pageMetadata } from '../../../lib/metadata';
import { SITE_URL } from '../../../lib/site';
import { rescueFaqJsonLd } from '../../../content/rescue-faq';
import JsonLd from '../../../components/JsonLd';

// The title and description lead with the words a stuck owner searches for
// ("take over a website from a previous developer", "developer left"), not
// the service's internal name.
export const metadata = pageMetadata({
  lang: 'en',
  path: '/rescue',
  title: 'Take Over a Website from a Previous Developer',
  description:
    'Your developer left and nobody understands the code? I take over websites and apps from a previous developer: audit first, fix what is broken, stabilize, and keep it running, without a costly rewrite. Based in Alexandria, Egypt; serving clients across Egypt and the Gulf.',
  shareTitle: 'Developer left? I take over your website | Belal Nagy',
  shareDescription:
    'I take over stuck and abandoned websites and apps from a previous developer: audit first, stabilize, and get them moving again, without a costly rewrite.',
  card: true,
});

export default function RescueLayout({ children }) {
  return (
    <>
      <JsonLd data={rescueFaqJsonLd('en', `${SITE_URL}/rescue`)} />
      {children}
    </>
  );
}
