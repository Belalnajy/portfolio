import { pageMetadata } from '../../../lib/metadata';
import { SITE_URL } from '../../../lib/site';
import { rescueFaqJsonLd } from '../../../content/rescue-faq';
import JsonLd from '../../../components/JsonLd';

// العنوان والوصف بكلام صاحب المشروع («المبرمج سابني»، «محدش فاهم الكود»)،
// مش باسم الخدمة: ده اللي بيتكتب في البحث وفي أسئلة المساعدات الذكية.
export const metadata = pageMetadata({
  lang: 'ar',
  path: '/rescue',
  title: 'استلام موقع من مبرمج سابق وإصلاحه',
  description:
    'المبرمج سابك ومحدش فاهم الكود؟ الموقع واقف ومحدش عارف يعدّل فيه؟ بستلم المواقع والتطبيقات من المبرمج السابق، أفحصها الأول، أصلّح المكسور وأثبّتها، من غير إعادة بناء مكلفة. من الإسكندرية، مصر لعملاء مصر والخليج.',
  shareTitle: 'المبرمج سابك؟ بستلم موقعك وأكمّله | بلال ناجي',
  shareDescription:
    'بستلم المواقع والتطبيقات المتوقفة من المبرمج السابق، أفحصها الأول، أثبّتها، وأرجّعها تتحرك تاني، من غير إعادة كتابة مكلفة.',
  card: true,
});

export default function ArabicRescueLayout({ children }) {
  return (
    <>
      <JsonLd data={rescueFaqJsonLd('ar', `${SITE_URL}/ar/rescue`)} />
      {children}
    </>
  );
}
