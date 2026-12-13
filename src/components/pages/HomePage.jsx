'use client';
import SiteShell from '../SiteShell';
import Hero from '../Hero';
import About from '../About';
import Projects from '../Projects';
import BrandLogos from '../BrandLogos';
import Testimonials from '../Testimonials';
import HowWeStart from '../HowWeStart';
import CtaBand from '../CtaBand';
import HomeFaq from '../HomeFaq';
import Contact from '../Contact';
import SectionMarker, { Numbered } from '../SectionMarker';
import HydrationChain from '../HydrationChain';

/**
 * The short landing page, in the order a client decides: the offer, the
 * proof (four flagship projects, the clients, the reviews), how a project
 * starts (or a stuck one is rescued), who Belal is, the common questions,
 * and a way in. WhatsApp/quote bands sit between the runs, so the next step
 * is never more than a scroll away. The experience timeline and the platform
 * suite live on /cv; the full archive on /work; the offer on /services.
 */
// The numbered sections, in page order: the headings carry the number and the
// margin marker follows the scroll through the same list.
const SECTION_IDS = ['projects', 'brands', 'testimonials', 'how-we-start', 'about', 'faq', 'contact'];

const HomePage = ({ lang, bundle }) => (
  <SiteShell lang={lang} bundle={bundle}>
    {/* The page hydrates piece by piece, top to bottom: the shell around it
        first, then the hero, then each section in turn. */}
    <HydrationChain>
      <Hero />
      <Numbered n="01"><Projects variant="home" /></Numbered>
      <Numbered n="02"><BrandLogos /></Numbered>
      <Numbered n="03"><Testimonials /></Numbered>
      <CtaBand copy="proof" />
      <Numbered n="04"><HowWeStart /></Numbered>
      <Numbered n="05"><About /></Numbered>
      <CtaBand copy="questions" />
      <Numbered n="06"><HomeFaq lang={lang} /></Numbered>
      <Numbered n="07"><Contact /></Numbered>
    </HydrationChain>
    <SectionMarker ids={SECTION_IDS} />
  </SiteShell>
);

export default HomePage;
