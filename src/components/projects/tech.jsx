import { brandColor } from '../../lib/brand-colors';
import {
  SiDjango,
  SiPostgresql,
  SiJquery,
  SiTailwindcss,
  SiOdoo,
  SiNextdotjs,
  SiNestjs,
  SiTypescript,
  SiMongodb,
  SiPrisma,
  SiSocketdotio,
  SiNodedotjs,
  SiExpress,
  SiFlask,
  SiCloudinary,
  SiTurborepo,
  SiOpenai,
  SiVite,
  SiFastapi,
  SiOpenlayers,
  SiCelery,
  SiRedis,
  SiFramer,
  SiLaravel,
  SiPhp,
  SiDocker,
  SiFirebase,
  SiVercel,
  SiRedux,
  SiReactquery,
  SiNx,
  SiRadixui,
  SiApple,
  SiAppstore,
  SiPwa,
  SiCodemagic,
  SiLeaflet,
  SiPuppeteer,
  SiTypeorm,
  SiKnexdotjs,
  SiGooglegemini,
} from 'react-icons/si';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaBootstrap,
  FaFilm,
  FaQrcode,
  FaEnvelope,
  FaChartLine,
  FaRobot,
  FaGraduationCap,
  FaHospital,
  FaFileExcel,
  FaAndroid,
  FaGooglePlay,
  FaMobileAlt,
  FaQuran,
  FaBug,
  FaPlug,
  FaUpload,
  FaCreditCard,
  FaLanguage,
  FaSearch,
  FaBell,
  FaCogs,
  FaSlidersH,
  FaCubes,
} from 'react-icons/fa';

/**
 * The technology marks of the project surfaces (rows, cards, the sheet, the
 * case-study page). Kept apart from Projects.jsx so the pieces of the
 * showcase can share them without importing each other in a circle;
 * Projects.jsx re-exports the public names for the older imports.
 */

// Every technology in the registry has a mark here: a brand icon where one
// exists, otherwise a plain glyph for what it is (an upload, a payment, a
// language). Anything missing renders as a neutral text chip (see
// getTechIcon), never as a generic </> icon that says nothing.
export const TECH_ICONS = {
  'HTML': FaHtml5,
  'CSS': FaCss3Alt,
  'JavaScript': FaJs,
  'React': FaReact,
  'Python': FaPython,
  'Django': SiDjango,
  'PostgreSQL': SiPostgresql,
  'jQuery': SiJquery,
  'Tailwind': SiTailwindcss,
  'Bootstrap': FaBootstrap,
  'TMDB API': FaFilm,
  'Odoo': SiOdoo,
  'Next.js': SiNextdotjs,
  'NestJS': SiNestjs,
  'TypeScript': SiTypescript,
  'MongoDB': SiMongodb,
  'Prisma': SiPrisma,
  'Socket.io': SiSocketdotio,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'TypeORM': SiTypeorm,
  'Nx Monorepo': SiNx,
  'Leaflet': SiLeaflet,
  'AI': FaRobot,
  'Flask': SiFlask,
  // SQLAlchemy has a mark, but at icon size it is an unreadable smudge; it
  // shows as a text chip instead.
  'Cloudinary': SiCloudinary,
  'Turborepo': SiTurborepo,
  'Puppeteer': SiPuppeteer,
  'QRCode': FaQrcode,
  'Recharts': FaChartLine,
  'Knex.js': SiKnexdotjs,
  'OpenAI': SiOpenai,
  'Vite': SiVite,
  'Radix UI': SiRadixui,
  'Nodemailer': FaEnvelope,
  'FastAPI': SiFastapi,
  'Gemini': SiGooglegemini,
  'Celery': SiCelery,
  'Redis': SiRedis,
  'Framer Motion': SiFramer,
  'MyFatoorah': FaCreditCard,
  'NELC': FaGraduationCap,
  'SCFHS': FaHospital,
  'Multer': FaUpload,
  'Excel Processing': FaFileExcel,
  'React Native': FaReact,
  'Android': FaAndroid,
  'Google Play': FaGooglePlay,
  'REST API': FaPlug,
  'Bug Fixing': FaBug,
  'UI/UX Redesign': FaMobileAlt,
  'Tajweed': FaQuran,
  'Laravel': SiLaravel,
  'PHP': SiPhp,
  'Docker': SiDocker,
  'Firebase': SiFirebase,
  'Vercel': SiVercel,
  'Vercel Serverless': SiVercel,
  'Redux': SiRedux,
  'React Query': SiReactquery,
  'iOS': SiApple,
  'App Store': SiAppstore,
  'App Store Connect API': SiAppstore,
  'PWA': SiPwa,
  'Codemagic': SiCodemagic,
  'Service Worker': FaCogs,
  'Web Push': FaBell,
  'SEO': FaSearch,
  'RTL': FaLanguage,
  'i18next': FaLanguage,
  'CMS': FaCubes,
  'Customization': FaSlidersH,
};

/** Rough perceived lightness (0–1) of a #RRGGBB colour. */
const lightness = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/**
 * Renders a technology mark in its own brand colour, sourced from
 * src/lib/brand-colors.js. Anything without a known brand colour falls back to
 * --brand-neutral, which follows the palette. A technology with no mark at
 * all returns null: where the name is written beside the mark that is
 * enough, and icon-only rows use TechMark, which shows a text chip instead.
 */
export const getTechIcon = (tech) => {
  const Icon = TECH_ICONS[tech];
  if (!Icon) return null;
  const color = brandColor(tech);
  if (!color) return <Icon className="text-[rgb(var(--brand-neutral))]" />;
  const l = lightness(color);
  // Black marks (Next.js, Express, Vercel) are monochrome brands: drawn in
  // the text colour, as those brands show themselves on dark backgrounds.
  if (l < 0.12) return <Icon className="text-[rgb(var(--foreground))]" />;
  // Dark but coloured (Django, Nx, OpenAI, Prisma): the brand hue, lifted
  // towards white in the dark theme only (.brand-lift in globals.css).
  if (l < 0.25) return <Icon className="brand-lift" style={{ '--brand': color }} />;
  return <Icon style={{ color }} />;
};

/**
 * One technology in an icon-only row: the mark, named for assistive tech and
 * on hover, or a small neutral chip with the name when there is no mark.
 */
export const TechMark = ({ tech, className = '' }) => {
  const icon = getTechIcon(tech);
  return icon ? (
    <span title={tech} role="img" aria-label={tech} className={className}>
      {icon}
    </span>
  ) : (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-[rgb(var(--border))] bg-[rgb(var(--muted))]/30 text-[11px] font-medium leading-5 text-[rgb(var(--muted-foreground))]" dir="ltr">
      {tech}
    </span>
  );
};
