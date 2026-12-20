import { pageMetadata } from '../../../lib/metadata';

export const metadata = pageMetadata({
  lang: 'ar',
  path: '/blog',
  // A plain-string title here would break the template chain and leave the
  // article pages without the Arabic name suffix; the object re-declares it.
  title: {
    absolute: 'المقالات | بلال ناجي',
    default: 'المقالات | بلال ناجي',
    template: '%s | بلال ناجي',
  },
  description:
    'مقالات للعملاء ومقالات هندسية من مشاريع حقيقية: تختار موقع ولا تطبيق، وتحدّد إيه قبل ما تطلب منصة تعليمية، وإزاي استلمت تطبيق شغال من غير ما يقف.',
  shareTitle: 'المقالات | بلال ناجي',
  shareDescription:
    'مقالات للعملاء ومقالات هندسية من مشاريع حقيقية: موقع ولا تطبيق، والمنصات التعليمية، واستلام تطبيق شغال.',
  card: true,
});

export default function BlogLayout({ children }) {
  return children;
}
