// English translation bundle.
// Loaded only on routes prerendered in this language; the other bundle is
// fetched on demand when the visitor switches (see src/i18n.js).
const en = {
    translation: {
      hero: {
        available: 'Open to freelance projects',
        greeting_start: 'Hi, I\'m ',
        name: 'Belal Nagy',
        headline: 'I build web platforms <1>from zero</1>, and fix the ones that <3>got stuck</3>.',
        view_projects: 'View Projects',
        freelance_title: 'Verified freelancer',
        freelance_rating: '100% positive client reviews',
        freelance_platforms: 'Khamsat',
        hire_me: 'Hire me for a project',
        hire_me_b: 'Get a free project estimate',
        role_line: 'Software Engineer · Full-Stack Developer',
        now_label: 'Now',
        now_value: 'Software Engineer @ Opportunities Makers',
        location: 'Alexandria, Egypt · working worldwide',
        scroll: 'Scroll'
      },
      about: {
        bento: {
          now: 'Now',
          now_value: 'Software Engineer @ Opportunities Makers',
          now_meta: 'Remote · Saudi Arabia',
          base: 'Based in',
          base_value: 'Alexandria, Egypt',
          base_meta: 'working worldwide',
          stack_title: 'Core stack',
          sky: {
            dawn: 'dawn here',
            day: 'daytime here',
            dusk: 'sunset here',
            night: 'night here',
          },
        },
        title: 'About me',
        portrait_alt: 'Belal Nagy, a black-and-white studio portrait',
        cv_link: 'The full CV: experience and the platform suite',
        teaching_link: 'I teach front-end at ITI: watch the lectures',
        subtitle: 'Full-stack developer in Alexandria, Egypt. I work in Next.js, Laravel, NestJS, Node.js, Django and PostgreSQL.',
        professional_summary: 'Professional Summary',
        values: {
          name: 'Belal Nagy',
          role: 'Full Stack Developer',
          location: 'Alexandria, Egypt'
        },
        summary_p1: 'Full-stack developer based in <1>Alexandria, Egypt</1>. I work in Next.js, Laravel, NestJS, Node.js, Django and PostgreSQL. I am currently a full-time Software Engineer at <3>Opportunities Makers Co. in Saudi Arabia</3>, working remotely.',
        summary_p2: 'I am the sole developer on <1>Bilqalam Institute</1>, a production learning platform serving thousands of enrolled students. It handles student enrollment and management, billing and invoicing, and the admin reporting dashboards the institute runs on. I built it and I maintain it alone, in <3>Next.js and Laravel</3>.',
        summary_p3: 'I also built a multi-tenant LMS engine that runs as <1>three separately branded accredited platforms</1>, Injaz, HC Holding and Mada Education, on one hardened Django and PostgreSQL core. I co-founded Indstrz, a B2B industrial platform, and taught front-end development to <3>{{students}}+ students</3> as an external instructor at ITI. Arabic and RTL work goes into every project I ship, including the financial and data-heavy interfaces.'
      },
      projects: {
        title: 'Featured projects',
        archive_title: 'Projects & case studies',
        subtitle: 'Selected projects, each with a case study on what I built and why.',
        search_placeholder: 'Search by name or technology...',
        no_results: 'No projects found matching your criteria',
        view_all: 'Explore the full archive: {{count}} projects, training work included',
        show_all: 'Show the full archive ({{count}} projects)',
        show_featured: 'Show featured only',
        clear_filters: 'Clear search and filters',
        load_more: 'Load more ({{count}} remaining)',
        featured_note: 'A hand-picked selection. The full archive is one click away.',
        kinds: {
          iti: 'ITI training project',
          event: 'Cursor Alexandria event project',
          learning: 'Learning project',
          venture: 'Co-founded venture'
        },
        industries: {
          all: 'All',
          education: 'Education & training',
          healthcare: 'Healthcare',
          commerce: 'Commerce & marketplaces',
          systems: 'Systems & dashboards',
          company: 'Company & brand sites',
          media: 'Media & entertainment'
        },
        modal: {
          technologies: 'Technologies',
          features: 'Key features & highlights',
          live_link: 'Visit live project',
          source_code: 'View source code',
          app_store: 'On the App Store',
          case_study: 'Read the case study',
          close: 'Close',
          suite_title: 'Same engine, different brands',
          suite_desc: 'This platform is one deployment of a shared LMS engine I built and maintain. Each client runs its own branded instance, with its own visual identity, accreditation and content, on top of the same accredited training, payment and certification core.'
        },
        items: {
          opptmakers: {
            impact: 'From first enquiry to delivered company, in one system',
            title: 'Opportunities Makers: CRM, Sales & Suppliers',
            desc: 'The internal system a Saudi consultancy runs on. It sets up companies for foreign investors, and this is where the work happens: the sales pipeline and contracts, formation cases through their stages, suppliers and their payments, each employee\'s month, and reports to the owner, with permissions set per employee. Arabic-first, fully RTL, and built for this one company.',
            features: [
              'Client and transaction management with Excel import and export',
              'Sales pipeline with follow-up tasks, price quotes and contract templates with locked clauses',
              'Suppliers section with payments, statements and a commissions calculator',
              'Stages board, client journeys by contract type and a My Transactions page per employee',
              'Permissions per employee as checkboxes, with ready templates',
              'Monthly and weekly reports emailed to the owner, and SMS to clients'
            ]
          },
          'opptmakers-platforms': {
            impact: 'A countdown on every government platform',
            title: 'Opportunities Makers: Platforms & Compliance',
            desc: 'A second internal system for the same consultancy, for a new service: running its client companies\' government platforms on a subscription. One column per platform with a countdown to expiry, a task board with day counters, alerts before anything lapses and a monthly report per employee. Separate subdomain and database, same accounts as the main CRM.',
            features: [
              'One column per platform: Qiwa, Muqeem, Mudad, GOSI, Balady, Zakat and Tax, medical insurance',
              'Yellow at 10 days, red at 5, and expired subscriptions locked for staff',
              'Labor contracts and renewals for every client company',
              'Task board with a counter since creation and another since work started',
              'Dashboard alerts, a news ticker and an expiry ticker',
              'Monthly report per employee with Excel export and printing'
            ]
          },
          'opptmakers-portals': {
            impact: 'The client reads the status instead of asking for it',
            title: 'Opportunities Makers: Client & Supplier Portals',
            desc: 'Two outward-facing portals for the same consultancy, each on its own subdomain. An investor signs in with a contract number and mobile number and follows the company formation step by step, with the documents the team has released. An outside agent sees the transactions sent to them and their statement. Both read from the internal system, so nothing is entered twice.',
            features: [
              'Journey timeline derived from the live transaction status',
              'Document vault with a visibility rule per document type',
              'Arabic and English, switchable by the client',
              'Supplier transactions as cards with progress and a statement of account',
              'Own subdomain per audience, with every other path a 404',
              'Sign-in attempt limits and SMS invitations with open counts'
            ]
          },
          'opptmakers-apps': {
            impact: 'Four apps, no app store',
            title: 'Opportunities Makers: Installable Apps',
            desc: 'The consultancy\'s four systems rebuilt for the phone and installable from the browser as four separate apps, each with its own icon. Tables become cards, a bottom bar replaces the side menu, and the desktop the staff use all day is untouched. No client data is ever cached on the device.',
            features: [
              'Staff CRM, compliance system, client portal and supplier portal as separate apps',
              'Bottom navigation built from the pages each user is allowed to open',
              'Cards in place of wide tables below desktop width',
              'Install guide for Android, iPhone and desktop inside each system',
              'Service worker that stores an offline page only',
              'Same release reaches desktop and phone at once'
            ]
          },
          'opptmakers-website': {
            impact: 'From request to the main domain in eight days',
            title: 'Opportunities Makers: Company Website',
            desc: 'The public website of the same consultancy, rebuilt in Arabic and English around the question a foreign investor asks first: what do I do, and in what order. A gold-wave identity, an interactive five-step journey, a package comparison, a page for the founding consultant, and a request form that lands in the company\'s own sales pipeline.',
            features: [
              'Five-step investor journey with three starting points',
              'Arabic and English pages with matching structure and hreflang',
              'Package comparison, service by service',
              'Animated page for the founding consultant, with an English edition',
              'Request form that creates a prospect in the internal sales system',
              'Static build served from the company\'s server, with structured data and sitemap'
            ]
          },
          bilqalam: {
            impact: 'Thousands of enrolled students',
            title: 'Bilqalam Institute, Online Qur’an & Arabic Academy',
            desc: 'A production learning platform for an institute teaching Qur’an, Arabic and Islamic studies online, serving thousands of enrolled students. I am the sole developer. I built the student enrollment and management system, the billing and invoicing, and the admin reporting dashboards the institute runs on, and I maintain the platform alone.',
            features: [
              'Sole developer, built and maintained alone',
              'In production, serving thousands of enrolled students',
              'Student enrollment and management system',
              'Billing and invoicing',
              'Admin reporting dashboards the institute runs on',
              'Fully Arabic and RTL, including the financial and data-heavy views',
              'Built in Next.js and Laravel'
            ]
          },
          medicta: {
            impact: 'Live on Google Play and the App Store',
            title: 'Medicta – Healthcare Booking App (Android & iPhone)',
            desc: 'A React Native app for patients in Saudi Arabia to book doctors, radiology, lab tests and medical offers, then pay online. I took it over from another developer in mid-2026, redesigned it screen by screen, rebuilt its booking and payment flows and brought it to both stores. Still developing it with the client.',
            features: [
              'Doctor search with daily time slots and the nearest branch picked by location',
              'Radiology, lab tests and offers with per-branch prices, a cart and online payment',
              'Wallet, statement, refunds to the original payment method and booking for family members',
              'Arabic and English, push notifications, and medicta.com links that open in the app',
              'Full redesign on a shared design system, in rounds of client notes with a test build each time',
              'Live on Google Play and the App Store, with more than 400 commits since the takeover'
            ]
          },
          mada: {
            title: 'Mada Education – Accredited Training Platform',
            desc: 'An accredited e-learning and training platform running on the same LMS engine as Injaz and HC Holding, with its own visual identity and course catalogue. Video-based lessons, assessments, payments and automated certificates.',
            features: [
              'Course catalogue with video lessons, progress tracking and per-lesson quizzes',
              'Automated certificate issuance with unique IDs and online verification',
              'Payment gateway integration with shopping cart and discount coupons',
              'Multi-role dashboards for administrators, instructors and trainees',
              'Celery + Redis async processing for notifications, exports and reports',
              'Independent brand theme layered over the shared, accredited LMS core'
            ]
          },
          mutlq: {
            title: 'Mutlq – Corporate Showcase Website',
            desc: 'A corporate showcase and digital-identity website presenting the organisation’s services and delivered work, built as a fast, fully RTL Arabic experience with a distinct visual identity.',
            features: [
              'Brand-led landing experience with services and project gallery sections',
              'Fully RTL Arabic layout with responsive design across all breakpoints',
              'Content-managed sections so pages can be updated without code changes',
              'SEO and performance optimisation for fast first paint',
              'Integrated contact and enquiry flow'
            ]
          },
          'coach-nasser': {
            impact: 'Bookings straight to WhatsApp',
            title: 'Coach Mohamed Nasser – Coaching Website',
            desc: 'An Arabic-first website for a fitness coach, with English at /en: 29 real client results, four fitness calculators and a booking sheet that opens WhatsApp with a ready message. Fully static, built on a reusable coach template.',
            features: [
              'Booking sheet that writes the WhatsApp message in the visitor\'s language',
              'Results gallery with a touch-safe before/after slider and goal filters',
              'Calories, protein, BMI and body-fat calculators that feed the booking',
              'Separate Arabic and English layouts with hreflang, share images and JSON-LD',
              'One validated config folder; empty sections hide themselves'
            ]
          },
          idrar: {
            impact: 'Real 3D, mid-90s on mobile',
            title: 'Idrar – Health Association Website',
            desc: 'A static Arabic website for a licensed breastfeeding-awareness association in Saudi Arabia, replacing its platform template. The hero is the logo drawn as a 3D drop in WebGL with no 3D library, and the site runs on its own server and domain.',
            features: [
              'Logo raymarched in WebGL with hand-written GLSL; a still CSS drop where 3D would be slow',
              'Cards that tilt, swipe rows on phones and scroll effects, built around the phone',
              'Governance pages: licence, board, general assembly and policies with their PDFs',
              'Donation page with a 3D bank card, and a page for the association\'s scientific journal',
              'Static files behind nginx with HTTPS, own domain and rollback releases'
            ]
          },
          critical: {
            impact: 'Stock per colour and size',
            title: 'CRITICAL – Custom Store for a Menswear Brand',
            desc: 'An online store built from scratch for an Egyptian menswear brand, with the dashboard that runs it: orders, cash on delivery, returns and stock counted per colour and size. On the brand\'s own server, and installable on a phone.',
            features: [
              'Animated storefront with a 3D hang tag, live search and a cart drawer',
              'Sizes switch off the moment their last piece is ordered',
              'Cash on delivery with delivery fees per governorate and promo codes',
              'Dashboard: orders, payments, returns and refunds, inventory and reports',
              'Staff roles, an activity log and a stock history for every piece'
            ]
          },
          oxgym: {
            impact: 'Website + system + members app',
            title: 'OX GYM – Complete Gym Package',
            desc: 'A complete package for a gym: a bilingual website that books free trials, a management system for the front desk and owner, and an installable members app with a digital card, workouts and push notifications. One live database, ready for any gym.',
            features: [
              'Website with live prices from the system and free-trial booking',
              'Front desk: barcode check-in, subscriptions, freezes, cashier shifts and reports',
              'Follow-up for expiring and inactive members with WhatsApp templates',
              'Members PWA: digital card, workouts, progress charts, points and a monthly leaderboard',
              'Offline mode, Web Push notifications and role-based permissions'
            ]
          },
          toyo228: {
            impact: 'Bulk search & Excel import',
            title: 'Toyo228 – B2B Auto Parts Platform',
            desc: 'A B2B e-commerce platform connecting Toyota spare parts wholesalers with retail shops, featuring bulk search via Excel uploads, multi-panel dashboards, and a Turborepo monorepo architecture.',
            features: [
              'Multi-role panels: Admin, Wholesaler, and Retail Shop dashboards',
              'Bulk part search via Excel file upload with template downloads',
              'Shared TypeScript interfaces across frontend and backend via monorepo',
              'JWT authentication with httpOnly cookies and ownership guards',
              'Image gallery with drag-and-drop upload and server-side optimization'
            ]
          },
          motors: {
            impact: 'Full Arabic car marketplace',
            title: 'Motors – Premium Car Marketplace',
            desc: 'A full-stack Arabic car marketplace platform for buying and selling new, used, and damaged vehicles with advanced search filters, user dashboards, and WhatsApp seller integration.',
            features: [
              'Advanced vehicle filtering by brand, price, fuel type, and condition',
              'User dashboard for managing car listings with full CRUD operations',
              'Image gallery with multi-photo upload and primary image selection',
              'RTL-first dark theme design optimized for the Saudi market',
              'WhatsApp integration for direct buyer-to-seller communication'
            ]
          },
          injaz: {
            impact: 'SCFHS-accredited, NELC-integrated',
            title: 'Injaz – Medical Education LMS',
            desc: 'A comprehensive Learning Management System for SCFHS-accredited medical training courses with video-based learning, MCQ assessments, certificate generation, and NELC integration for the Saudi healthcare sector.',
            features: [
              'SCFHS-accredited video courses with progress tracking and quizzes',
              'Automated certificate generation with unique IDs and verification system',
              'MyFatoorah payment gateway integration with shopping cart and coupons',
              'NELC (National E-Learning Center) integration for course accreditation',
              'Celery + Redis async task processing for email notifications and reports',
              'Bilingual Arabic/English interface with full RTL support'
            ]
          },
          hcholding: {
            title: 'HC Holding – Health Cluster Training Center',
            desc: 'A specialized LMS platform for the Health Cluster Holding Company in Makkah, providing SCFHS-accredited CPR, BLS, First Aid, and nursing training courses with automated certification.',
            features: [
              'SCFHS-accredited healthcare training (CPR, BLS, First Aid, TOT)',
              'Video-based learning with per-video quiz assessments and progress tracking',
              'Automated certificate issuance with QR code verification',
              'MyFatoorah payment integration with bank transfer receipt upload',
              'NELC integration for national e-learning compliance and reporting',
              'Multi-role system: Admin, Instructor, and Trainee dashboards'
            ]
          },
          indstrz: {
            impact: 'Plug and Play Venture Ready',
            title: 'Indstrz, B2B Industrial Platform',
            desc: 'A B2B procurement platform with digital RFQ workflows, real-time negotiation and automated conversation management. Selected for the Venture Ready Program, implemented by Plug and Play with support from GIZ Egypt and ITIDA, hosted at Creativa Innovation Hubs in Alexandria.',
            features: [
              'Selected for the Venture Ready Program by Plug and Play, with GIZ Egypt and ITIDA support',
              'Hosted at Creativa Innovation Hubs in Alexandria',
              'Digital RFQ workflows between buyers and verified vendors',
              'Real-time messaging and notifications using Socket.io',
              'Role-based access control with JWT token revocation',
              'Layered architecture using a modular application factory pattern'
            ]
          },
          uduipa: {
            impact: 'Thousands of memberships automated',
            title: 'UDUIPA – University Union Digital Platform',
            desc: 'Official academic union platform for centralized membership management and automated verification workflows using a high-performance monorepo.',
            features: [
              'Centralized membership management and official academic verification',
              'Scalable RBAC system with secure JWT authentication',
              'Automated document pipelines for PDF generation and QR codes',
              'Fully localized RTL UI (Arabic, English, French) with analytics'
            ]
          },
          waferlee: {
            title: 'Waferlee – Community Deals & Coupons',
            desc: "Discovery platform enabling community deal voting, submissions, and moderation with a custom 'Temperature' algorithm for trending content.",
            features: [
              "Robust voting engine with custom 'Temperature' algorithm",
              'Real-time community voting, deal submissions, and moderation',
              'Secure interactions with RBAC and Google ReCAPTCHA',
              'Automated email flows and multi-channel notifications'
            ]
          },
          baserah: {
            title: 'Baserah AI – Intelligent HR Platform',
            desc: 'Full-stack AI HR platform automating KPI extraction, assessment generation, and talent evaluation from unstructured data.',
            features: [
              'Automated competency and KPI extraction from job descriptions',
              'AI-driven MCQ generation and structured talent evaluation',
              'Localized Arabic/English interface for large organizations',
              'High-performance NoSQL backend with modular async workflows'
            ]
          },
          sf_portal: {
            title: 'S&F Digital Portfolio – Corporate Portal',
            desc: 'Premium corporate portal consolidating investment inquiries, store requests, and job applications for multiple business verticals.',
            features: [
              'Modular UI library and interactive components using Framer Motion',
              'Consolidated multi-vertical requests into a single platform',
              'Robust multi-part form handling and real-time validation',
              'Integrated with Django REST API for critical business workflows'
            ]
          },
          journal: {
            title: 'Scientific Journal Management System',
            desc: 'A full-stack double-blind peer-review system for managing academic journals for a Saudi University. Built with React, NestJS, TypeORM, and PostgreSQL within an Nx Monorepo architecture.',
            features: [
              'Four user roles: Admin, Editor, Reviewer, Researcher with JWT authentication',
              'Double-blind peer-review system',
              'Research submission and automated evaluation scoring',
              'Issue management and online payments integration',
              'PDF preview, QR code generation, and automated acceptance certificates',
              'Advanced permission handling and role-based access control'
            ]
          },
          profleet: {
            impact: 'Real-time GPS tracking',
            title: 'Pro Fleet – Intelligent Fleet Management System',
            desc: 'A multilingual fleet management platform with real-time GPS tracking, analytics, and role-based dashboards for a Saudi startup. Features AI chatbot and interactive maps.',
            features: [
              'Real-time GPS tracking with interactive Leaflet maps',
              'AI chatbot for smart user assistance',
              'Multilingual support with RTL for Arabic',
              'Role-based dashboards and analytics',
              'Automated billing and payment processing',
              'Live shipment tracking and fleet operations management'
            ]
          },
          clinic: {
            title: 'Clinic Management System (ITI Graduation Project)',
            desc: 'A comprehensive clinic management system with smart appointment scheduling, role-based dashboards, and real-time analytics. Features AI chatbot using Hugging Face.',
            features: [
              'Smart appointment scheduling and reminders',
              'AI chatbot for patient assistance and booking',
              'Role-based dashboards for doctors, staff, and patients',
              'Real-time analytics and reporting',
              'Prescription and billing management',
              'User authentication and role-based access control'
            ]
          },
          manqla: {
            title: 'Manqla – Interior Design Web App',
            desc: 'A modern interior design showcase web app built for a Saudi company. Features animations, RTL support, and dynamic sliders for a smooth user experience.',
            features: [
              'Responsive design with RTL (Arabic) support',
              'Animated hero sections and sliders',
              'Interactive components for product exploration',
              'Email contact form integrated with EmailJS'
            ]
          },
          orca: {
            title: 'Orca – Premium Clothing Brand E-commerce Website',
            desc: 'A full-featured, modern e-commerce platform for a premium clothing startup. Features product browsing, cart/wishlist management, JWT-secured authentication, and Paymob payment integration.',
            features: [
              'Modern responsive UI with dark/light mode',
              'Product catalog with advanced filtering',
              'Cart and wishlist management',
              'JWT-secured authentication and authorization',
              'Paymob payment integration',
              'Smooth animations using Framer Motion'
            ]
          },
          amarna: {
            title: 'Amarna Travel – Website Customization',
            desc: 'Enhanced the official website of Amarna Travel (built using TrekkSoft CMS) for a better Arabic user experience and visual consistency.',
            features: [
              'RTL adjustments for Arabic content',
              'Improved layout and section structure',
              'Cross-platform UI consistency'
            ]
          },
          inventory: {
            title: 'Inventory Management System',
            desc: 'A role-based inventory system using HTML, CSS, JavaScript, Bootstrap, Django, and PostgreSQL.',
            features: [
              'Role-based access control',
              'Real-time stock management',
              'Order processing and shipment tracking',
              'Supplier and customer management',
              'Reporting and analytics'
            ]
          },
          cinemascore: {
            title: 'CinemaScore',
            desc: 'A dynamic web app for movie/TV show lists with TMDB API integration.',
            features: [
              'Movie/TV show browsing',
              'Watchlist functionality',
              'Advanced search capabilities',
              'Language switching support'
            ]
          },
          movieweb: {
            title: 'Movie Web Application',
            desc: 'A dynamic movie web application using HTML, CSS, JavaScript, jQuery, and Tailwind CSS.',
            features: [
              'Responsive UI for browsing',
              'Interactive features',
              'Real-time updates',
              'Enhanced user experience'
            ]
          },
          hms_odoo: {
            title: 'Hospital Management System',
            desc: 'An HMS module for patients, departments, and doctors using Odoo.',
            features: [
              'Patient records management',
              'Department organization',
              'Automated email validation',
              'CRM integration'
            ]
          },
          bookstore: {
            title: 'Bookstore Web Application',
            desc: 'A comprehensive bookstore web application with interactive UI.',
            features: [
              'Interactive browsing interface',
              'Client-side validation',
              'Dynamic content updates'
            ]
          },
          library: {
            title: 'Library Management System',
            desc: 'A library management system built with Django and PostgreSQL for cataloguing and search.',
            features: [
              'Book cataloging system',
              'CRUD operations for books',
              'Category management',
              'Search functionality'
            ]
          },
          alva_ai: {
            title: 'Alva AI (PULSE) – Marketing Automation',
            desc: 'AI-powered marketing automation platform generating localized content for Saudi social media markets using GPT-4o-mini and real-time enrichment.',
            features: [
              'AI content generation for TikTok, Instagram, X, Snapchat, and WhatsApp',
              'Advanced localized prompt engineering for Saudi colloquial Arabic',
              'Real-time hashtag enrichment via SerpAPI integration',
              'Layered backend with subscription-based entitlements and throttling'
            ]
          },
          sonomedix: {
            title: 'Sonomedix News – Medical Media Portal',
            desc: 'A professional medical news platform focusing on healthcare, beauty, and pediatric updates with dynamic content management.',
            features: [
              'Exclusive medical articles and clinical highlights',
              'Advanced healthcare categories and semantic tagging',
              'High-performance news engine with real-time updates',
              'Clean, modern medical UI for professional practitioners'
            ]
          },
          nextstop: {
            title: 'NextStop Visa – Travel & Visa Services',
            desc: 'A visa assistance platform focusing on UK ETA and international travel documents with automated eligibility checking.',
            features: [
              'Intelligent UK ETA eligibility checker tool',
              'Streamlined online application forms and document handling',
              'Multi-visa support for global international travels',
              'Real-time application status tracking and notifications'
            ]
          },
          kmbc: {
            title: 'KMBC – Kuwait Modern Building Company',
            desc: 'A corporate engineering and construction website for leading building projects in Kuwait.',
            features: [
              'Comprehensive construction project portfolio showcase',
              'Industrial service listings and technical capabilities',
              'Professional architectural design and 3D visual highlights',
              'Modern corporate identity for major engineering firms'
            ]
          },
          rabzan: {
            title: 'Rabzan Trading – Global Logistics Solutions',
            desc: 'A premium logistics platform specializing in global trade and sourcing services from China with quality assurance.',
            features: [
              'Global sourcing, verification, and international shipping',
              'Rigorous quality control inspection and vendor audits',
              'End-to-end supply chain optimization and management',
              'Premium Dark UI experience for industrial procurement'
            ]
          },
          sems: {
            title: 'Tahsili Platform – Saudi Educational Portal',
            desc: 'An educational platform designed for Saudi students to excel in Tahsili exams through structured learning and tracking.',
            features: [
              'Student performance dashboard and analytics',
              'Comprehensive study materials and interactive lectures',
              'Automated exam simulation and results analysis',
              'Personalized learning paths and progress tracking'
            ]
          },
          quotemate: {
            title: 'QuoteMate – AI-Powered RFQ Solutions',
            desc: 'An intelligent platform that leverages AI to transform unstructured RFQ requests into professional quote documents.',
            features: [
              'AI-driven data extraction from PDF and image RFQs',
              'Automated professional quote generation in seconds',
              'Seamless document structuring and database archiving',
              'Optimized workflow for industrial sales teams'
            ]
          },
          dmagni: {
            title: 'Dmagni – AI Virtual Try-on Fashion',
            desc: 'A cutting-edge AI fashion platform allowing users to virtually try on clothes in seconds for a revolutionary e-commerce experience.',
            features: [
              'Realistic AI-powered virtual clothes fitting simulation',
              '15-second simulation speed for high-volume retailers',
              'Compatibility with various outfit styles and body types',
              'SaaS model for modular integration into e-commerce sites'
            ]
          },
          cme: {
            title: 'Itimad Tibbi – Accredited CME Hours Platform',
            desc: 'A professional medical education system for tracking SCFHS-accredited hours and certifications in Saudi Arabia.',
            features: [
              'SCFHS-accredited medical training courses and exams',
              'Instant certificate generation and verification system',
              'Personalized hours tracking dashboard for clinicians',
              'Automated synchronization with licensing databases'
            ]
          },
          dpms: {
            title: 'DiaMonitor – Advanced Diabetes SaaS',
            desc: 'A data-driven SaaS platform for diabetes management with real-time glucose monitoring and professional healthcare insights.',
            features: [
              'Real-time data synchronization with CGM and IoT devices',
              'Dedicated Doctor and Patient interactive health portals',
              'Predictive analytics for glucose trends and health alerts',
              'Modern, intuitive healthcare dashboard and reporting'
            ]
          }
        }
      },
      platform_suite: {
        title: 'One engine, many brands',
        subtitle: 'Instead of rebuilding an LMS for every client, I built one accredited training engine and deploy it as separate branded platforms, each with its own visual identity, content and accreditation, sharing a single hardened core.',
        shared_title: 'What every deployment inherits',
        capabilities: {
          engine: 'Shared Django + PostgreSQL Core',
          accreditation: 'Accreditation & Certificates',
          payments: 'Payments & Coupons',
          rtl: 'Bilingual AR/EN with RTL',
          roles: 'Multi-Role Dashboards',
          branding: 'Per-Client Theming'
        },
        members: {
          injaz: 'Continuing medical education for the Saudi healthcare sector, SCFHS-accredited with NELC integration.',
          hcholding: 'Health Cluster Holding training centre in Makkah: CPR, BLS, First Aid and nursing programmes.',
          mada: 'Accredited general training and e-learning platform with its own catalogue and brand identity.'
        },
        footnote: 'One codebase, one deployment pipeline, one security model, three products. New clients launch in days instead of months, and every fix or feature lands across the whole suite at once.'
      },
      brands: {
        title: 'Who I have built for',
        subtitle: 'Companies, institutes and products I have built software for.'
      },
      skills: {
        title: 'Skills & expertise',
        subtitle: 'A comprehensive overview of my technical skills and areas of expertise with proficiency levels.',
        categories: {
          all: 'All',
          languages: 'Programming languages',
          frameworks: 'Frameworks & libraries',
          devops: 'DevOps, infra & security',
          databases: 'Databases & APIs',
          soft: 'Workflow & soft skills'
        },
        soft_skills: {
          communication: 'Communication',
          presentation: 'Presentation',
          problem_solving: 'Problem Solving',
          time_management: 'Time Management',
          adaptability: 'Adaptability'
        }
      },
      timeline: {
        title: 'Experience & education',
        subtitle: 'My professional journey and academic background',
        labels: {
          work: 'Work',
          education: 'Education'
        },
        items: [
          {
            key: 'opptmakers',
            title: 'Software Engineer',
            company: 'Opportunities Makers Co. (Saudi Arabia)',
            location: 'Remote, Saudi Arabia',
            period: '07/2026 - Present',
            employment: 'Full-time',
            description: [
              'Building everything a consultancy for foreign investors in Saudi Arabia runs on: its internal CRM with sales and suppliers, a compliance system, client and supplier portals, and the public website',
              'Arabic-first, fully RTL interface with access scoped per employee',
              'Step-by-step tracking of each formation case, visible to the client through a portal and installable as phone apps',
              'Next.js and React on the front, NestJS and PostgreSQL behind it, Tailwind CSS throughout'
            ]
          },
          {
            key: 'ezsec',
            title: 'Software Engineer',
            company: 'ezSec Inc (Canada)',
            location: 'Remote, Kitchener, Canada',
            period: '01/2026 - 12/2026',
            employment: 'Remote',
            description: [
              'Worked remotely as a Software Engineer at a Canadian cybersecurity company that builds easy-to-use security solutions',
              'Built, maintained, and shipped software products end-to-end within a fully remote team',
              'Handled DevOps tasks: deploying finished software to production servers, configuring environments, and keeping services running'
            ]
          },
          {
            key: 'indstrz',
            title: 'Co-Founder',
            company: 'Indstrz',
            location: 'Remote, Egypt',
            period: '01/2024 - Present',
            employment: 'Side venture',
            description: [
              'Co-founded a B2B industrial platform for industrial procurement',
              'Selected for the Venture Ready Program, implemented by Plug and Play with support from GIZ Egypt and ITIDA, hosted at Creativa Innovation Hubs in Alexandria',
              'Built the digital RFQ workflow and the real-time negotiation engine',
              'Led technical development using Next.js, Flask and PostgreSQL'
            ]
          },
          {
            key: 'sf',
            title: 'Full-Stack Developer',
            company: 'S&F (Saudi Arabia)',
            location: 'Remote, Saudi Arabia',
            period: '07/2025 - Present',
            employment: 'Part-time',
            description: [
              'Built and maintained full-stack applications using Django, Node.js, React.js, and PostgreSQL',
              'Designed and deployed backend services & RESTful APIs for web and mobile apps',
              'Improved database performance and ensured application scalability'
            ]
          },
          {
            key: 'iti_instructor',
            title: 'External Instructor - Front-End Development',
            company: 'Information Technology Institute (ITI)',
            location: 'Remote, Egypt',
            period: '07/2025 - Present',
            employment: 'Contract',
            description: [
              'Taught Front-End Development (HTML, CSS, JavaScript) to more than {{students}} students',
              'Designed and delivered practical coding sessions and real-world project guidance'
            ]
          },
          {
            key: 'freelance',
            title: 'Freelance Web Developer',
            company: 'Self-Employed',
            location: 'Remote, Egypt',
            period: '03/2025 - Present',
            employment: 'Freelance',
            description: [
              'Built full-stack, production-ready web apps for Gulf clients',
              'Delivered scalable, multilingual, and RTL-supported platforms',
              'Used React, Next.js, NestJS, Django, and PostgreSQL'
            ]
          },
          {
            key: 'iti_intern',
            title: 'Full Stack Development Using Python Intern',
            company: 'Information Technology Institute (ITI)',
            location: 'Hybrid, Egypt',
            period: '11/2024 - 04/2025',
            employment: 'Internship',
            description: [
              'Worked on hands-on projects covering Python, Django, databases, and front-end technologies'
            ]
          },
          {
            key: 'ezdk',
            title: 'IT Infrastructure Intern',
            company: 'Al Ezz Dekheila Steel Co. (EZDK)',
            location: 'Alexandria, Egypt',
            period: '09/2022 - 10/2022',
            employment: 'Internship',
            description: [
              'Gained hands-on experience in IT infrastructure and software development',
              'Assisted in software development tasks and IT support'
            ]
          },
          {
            key: 'alexu',
            title: 'Bachelor of Business (English Section) – Business Information Systems (BIS)',
            company: 'Alexandria University',
            location: 'Alexandria, Egypt',
            period: '07/2019 - 07/2023',
            description: [
              'Graduated with Very Good (GPA: 3.265)',
              'Graduation Project: Jewellery Store Website | Grade: A'
            ]
          }
        ]
      },
      stats: {
        projects: 'Client Projects',
        clients: 'Clients Served'
      },
      certifications: {
        title: 'Courses & certifications',
        subtitle: 'Professional development and continuous learning journey',
        items: {
          python_django: 'The Python and Django Learning Guide',
          intro_python: 'Introduction to Python',
          docker: 'Docker Training Course for the Absolute Beginner',
          git_github: 'Git and GitHub',
          web_dev: 'Web Development Challenger Track',
          ui_ux: 'Mobile App Design Course UI/UX',
          redhat: 'Red Hat System Administration I',
          android: 'Android Application Development'
        }
      },
      services: {
        title: 'Services I offer',
        subtitle: 'Websites, platforms and internal systems in Arabic and English, built by one developer you deal with directly.',
        ready: 'Ready to start your project?',
        get_in_touch: 'Get in touch',
        rescue_cta: 'Project stuck? See how a rescue works →',
        list: [
          {
            title: 'Full-stack custom development',
            desc: 'End-to-end development of high-performance web applications using modern stacks like React, Next.js, Django, and NestJS.',
            features: [
              'SaaS & Enterprise Solutions',
              'E-commerce Platforms',
              'Progressive Web Apps (PWA)',
              'Scalable Cloud Architecture'
            ]
          },
          {
            title: 'AI & backend engineering',
            desc: 'Building robust server-side infrastructures and integrating AI-driven features for automation and intelligent data processing.',
            features: [
              'Secure REST & GraphQL APIs',
              'AI Chatbots & LLM Integration',
              'Database Design & Optimization',
              'Real-time Data Systems'
            ]
          },
          {
            title: 'Modern UI/UX & RTL localization',
            desc: 'Creating pixel-perfect, accessible, and fast-loading interfaces with specialized support for Arabic (RTL) and multilingual markets.',
            features: [
              'Multilingual & RTL Mastery',
              'Advanced Framer Motion Animations',
              'SEO & Performance Optimization',
              'Responsive & Adaptive Design'
            ]
          },
          {
            title: 'Security & DevOps strategy',
            desc: 'Ensuring your applications are secure, stable, and ready for growth with enterprise-grade security and automated deployment lines.',
            features: [
              'JWT & Role-Based Security',
              'CI/CD & Docker Workflows',
              'Load Balancing & Scaling',
              'Technical Consultation'
            ]
          },
          {
            title: 'Legacy code takeover & technical audit',
            desc: 'I take over inherited and abandoned codebases. The audit comes first, so you know what is wrong and what it costs before any work starts.',
            features: [
              'Full audit of an inherited codebase with a written report',
              'A clear estimate of what it costs to fix, before any work starts',
              'Bug fixing, refactoring and performance work on live systems',
              'Taking over projects abandoned by a previous developer'
            ]
          }
        ]
      },
      process: {
        title: 'From first call to live product',
        subtitle: 'A predictable process with a clear deliverable at every step, so you always know what is happening and what comes next.',
        steps: {
          discovery: {
            title: '1. Discovery call',
            desc: 'We talk through the goal, the users and the constraints. I ask the awkward questions early (budget, deadlines, integrations) so nothing surprises us later.',
            deliverable: 'Deliverable: written scope summary'
          },
          blueprint: {
            title: '2. Scope & blueprint',
            desc: 'I turn the conversation into a concrete plan: features broken into phases, the data model, the stack, and a realistic timeline with milestones.',
            deliverable: 'Deliverable: proposal + timeline'
          },
          build: {
            title: '3. Build in milestones',
            desc: 'Development happens in reviewable chunks, not one big reveal. You get a staging link from the first milestone and can follow progress the whole way.',
            deliverable: 'Deliverable: staging link per milestone'
          },
          review: {
            title: '4. Review & hardening',
            desc: 'Your feedback on each milestone gets folded in, then I test the flows end to end: validation, permissions, edge cases, mobile, and RTL.',
            deliverable: 'Deliverable: tested, fixed build'
          },
          launch: {
            title: '5. Launch',
            desc: 'Deployment, domain and SSL, environment configuration, SEO basics and analytics. I hand over the repository, credentials and a short walkthrough.',
            deliverable: 'Deliverable: live site + handover'
          },
          support: {
            title: '6. Post-launch support',
            desc: 'A warranty window after launch for any defect in what was delivered, plus an optional retainer for ongoing features and maintenance.',
            deliverable: 'Deliverable: warranty + optional retainer'
          }
        }
      },
      packages: {
        title: 'Ways we can work together',
        subtitle: 'Three common shapes for a project. Every engagement is scoped to what you actually need; these are starting points, not boxes.',
        most_popular: 'Most popular',
        on_request: 'Quote on request',
        cta: 'Request a quote',
        footnote: 'Not sure which fits? Send me a short description of your project and I will reply with a recommended scope, timeline and price, with no obligation.',
        tiers: {
          landing: {
            name: 'Website & landing page',
            tagline: 'A fast, polished marketing presence that converts visitors and looks right on every screen.',
            price: '',
            timeline: 'Typically 1–2 weeks',
            features: [
              'Custom design, no recycled templates',
              'Fully responsive, mobile-first build',
              'Bilingual Arabic/English with full RTL',
              'SEO fundamentals and performance tuning',
              'Contact form and WhatsApp integration',
              'Deployment, domain and SSL setup'
            ]
          },
          platform: {
            name: 'Full-stack platform',
            tagline: 'A complete product with accounts, dashboards, payments and an admin panel, built to grow.',
            price: '',
            timeline: 'Typically 4–10 weeks',
            features: [
              'Everything in the website package',
              'Custom backend, database design and REST APIs',
              'Authentication with role-based dashboards',
              'Payment gateway and invoicing integration',
              'Admin panel with reports and exports',
              'Optional AI features and real-time updates',
              'Staging environment and milestone reviews'
            ]
          },
          retainer: {
            name: 'Ongoing partner',
            tagline: 'A monthly arrangement for teams that need continuous development, not a one-off delivery.',
            price: '',
            timeline: 'Monthly, cancel anytime',
            features: [
              'Reserved development hours each month',
              'New features and iterative improvements',
              'Bug fixing and performance monitoring',
              'Dependency and security updates',
              'Priority response times',
              'Technical consultation and code review'
            ]
          }
        }
      },
      case_studies: {
        previous: 'Previous case study',
        next: 'Next case study',
        label: 'Case study',
        back: 'Back to projects',
        visit: 'Visit live site',
        cta_title: 'Have a project like this in mind?',
        cta_subtitle: 'Tell me what you are building and I will come back with a recommended scope, timeline and price.',
        cta_button: 'Start a conversation',
        screens_title: 'The product',
        screen_alt: '{{name}}, screen {{n}}',
        screen_mobile_alt: '{{name}} on a phone',
        facts: {
          role: 'My role',
          scope: 'Scope',
          audience: 'Audience'
        },
        sections: {
          challenge: 'The challenge',
          approach: 'The approach',
          delivered: 'What I built',
          outcome: 'The outcome',
          stack: 'Technology stack'
        },
      },
      testimonials: {
        title: 'What people say',
        subtitle: 'Reviews from clients I have worked with through freelance platforms.',
        positive_reviews: 'Positive reviews',
        reviews_count: 'Reviews',
        view_review: 'View Full Review on {{platform}}',
        time: {
          days: '{{count}} days ago',
          month_one: '1 month ago',
          months: '{{count}} months ago',
          months_many: '{{count}} months ago',
          year_one: '1 year ago',
          years: '{{count}} years ago'
        },
        items: {
          salman_a: {
            text: 'Creative and respectful. It was a pleasure working together.',
            role: 'Client - Khamsat'
          },
          amsb_a: {
            text: 'A highly experienced person, excellent manners, fast delivery, and an honest advisor. Thank you so much, Engineer Belal.',
            role: 'Client - Khamsat'
          },
          abu_w: {
            text: 'I want to express my complete satisfaction with the delivered work. Belal has high competence and clear expertise, executing exactly what was required with precision and professionalism. The service quality was excellent and exceeded expectations, with great attention to the finest details. Communication was fast and clear throughout the project, with continuous follow-up and care to explain every step. He also met the delivery deadline; in fact he finished in record time without compromising quality. A professional developer you can rely on, delivering outstanding results with full confidence.',
            role: 'Client - Khamsat'
          },
          ahmed_e: {
            text: 'The work was exactly what I wanted, in a reasonable time. This will not be my last project with Engineer Belal, God willing.',
            role: 'Client - Khamsat'
          },
          amal_a: {
            text: 'Masha Allah on the speed and quick response, you did what was required and more. Thank you!',
            role: 'Client - Khamsat'
          },
          ahmed_y: {
            text: 'Excellent',
            role: 'Client - Khamsat'
          },
          aseel_a: {
            text: 'Brother Belal, thank you for the effort you put in. I would be honoured to work with you again on future projects because of how well you deal with people, and I recommend you to everyone. His work is precise and excellent. Thank you.',
            role: 'Project Owner'
          },
          abo_m: {
            text: 'Thank you for your efforts.',
            role: 'Client - Khamsat'
          },
          royal_eagles: {
            text: 'High-end service and a very respectable person.',
            role: 'Client - Khamsat'
          },
          nouf_a: {
            text: "I thank the engineer for his honesty, work, and speed of response. I will be with him in all my future work, God willing.",
            role: 'Client - Khamsat'
          },
          ahmed_a: {
            text: 'Excellent experience with Engineer Belal, professional in dealing, cooperative, and responds to changes with flexibility. He completed the work with high quality and communication was smooth throughout.',
            role: 'Client - Khamsat'
          }
        }
      },
      contact: {
        title: 'Get in touch',
        subtitle: 'Tell me what you are building and where it stands.',
        reply_time: 'I reply within 24 hours',
        quote_note: 'Quote on request, no obligation',
        info: {
          email: 'Email',
          phone: 'Phone',
          location: 'Location',
          linkedin: 'LinkedIn',
          alexandria: 'Alexandria, Egypt',
          show_phone: 'Show phone number',
          whatsapp: 'WhatsApp',
          whatsapp_cta: 'Chat on WhatsApp'
        },
        form: {
          name: 'Name',
          email: 'Email',
          message: 'Message',
          placeholders: {
            name: 'Your Name',
            email: 'your@email.com',
            message: 'Your message...'
          },
          submit: 'Send Message',
          sending: 'Sending...'
        },
        notifications: {
          success: "Message sent successfully! I'll reply within 24 hours.",
          error: 'Failed to send message. Please email me directly at belalnajy9@gmail.com.',
          unavailable: 'The contact form is not available right now. Please email me directly at belalnajy9@gmail.com.'
        }
      },
      nav: {
        home: 'Home',
        about: 'About',
        timeline: 'Timeline',
        projects: 'Projects',
        suite: 'Product Suite',
        services: 'Services',
        testimonials: 'Testimonials',
        now: 'Now',
        blog: 'Blog',
        rescue: 'Legacy Rescue',
        rescue_short: 'Rescue',
        rescue_project: 'Rescue a project',
        contact_short: 'Contact',
        cv: 'CV',
        uses: 'Uses',
        teaching: 'Teaching',
        privacy: 'Privacy',
        contact: 'Contact',
        download_cv: 'Download CV'
      },
      start: {
        title: 'How we start',
        subtitle: 'A short call, a written scope, then work you can follow from the first milestone. No surprises on scope or price.',
        full_process: 'See all six steps',
        rescue_title: 'Already have a project that is stuck?',
        rescue_body: 'The developer left, the bugs pile up, and nobody dares touch the code. I audit it first, then stabilize it, without a rewrite from scratch.',
        rescue_cta: 'How a rescue works'
      },
      cta_band: {
        proof: {
          title: 'Want work like this on your project?',
          body: 'Send a few lines about it. Quote on request, no obligation.'
        },
        questions: {
          title: 'Would you rather ask me directly?',
          body: 'Not sure what your project needs, or what it would take? Describe it in a few lines and I will tell you where I would start.'
        }
      },
      cmdk: {
        placeholder: 'Search sections, case studies...',
        sections: 'Sections',
        case_studies: 'Case studies',
        actions: 'Actions',
        no_results: 'No results',
        download_cv: 'Download CV',
        switch_lang: 'العربية',
        hint: 'Navigate',
        open_hint: 'Press ⌘K to navigate',
      },
      now_page: {
        title: 'Now',
        subtitle: 'What I am focused on these days, updated as life changes.',
        updated: 'Last updated: December 2026',
        focus_title: 'Working on',
        focus: [
          'Full-time Software Engineer at Opportunities Makers Co. (Saudi Arabia, remote): building the internal client and transaction management platform for a consultancy that handles company formation for foreign investors',
          'Indstrz, the B2B industrial procurement platform I co-founded: RFQ workflows and the real-time negotiation engine',
          'Freelance projects for clients in Egypt and the Gulf, with a focus on Arabic-first platforms',
        ],
        learning_title: 'Sharpening',
        learning: [
          'Security engineering practices from working inside a cybersecurity company',
          'Production infrastructure: deployment pipelines, server operations and monitoring',
          'AI-assisted development workflows, used with review discipline',
        ],
        availability_title: 'Availability',
        availability_body: 'I work full-time at Opportunities Makers and take freelance projects with a clear scope alongside it. The easiest way to start one is the contact form.',
        availability_cta: 'Start a conversation',
      },
      rescue_page: {
        badge: 'Legacy code rescue',
        title: 'Project stuck? I take it from here.',
        subtitle:
          'The developer disappeared, the bugs are piling up, and nobody dares to touch the code. I take over inherited and abandoned codebases, stabilize them, and get them moving again, without the "rewrite from scratch" that costs you six months and the product you already paid for.',
        signs_title: 'This page is for you if…',
        signs: [
          'The previous developer vanished mid-project, or handed over code with no documentation',
          'The site or app is live, earning, and breaking, and every fix seems to break something else',
          'You got a quote for a full rewrite and it felt like paying twice for the same product',
          'Nobody on your side knows how to deploy it, or where the credentials even are',
          'An agency built it, the contract ended, and now every small change takes weeks',
        ],
        process_title: 'How a rescue actually works',
        steps: [
          {
            title: 'Audit first: you pay for clarity before any fix',
            desc: 'I get the project building and running from scratch, map what exists, and hand you a written report: what is broken, what is risky, what it costs to fix. You decide with real information.',
          },
          {
            title: 'Stop the bleeding',
            desc: 'The bugs that lose you money or users get fixed first: payment failures, crashes, broken flows. You see visible progress in the first week, not after a quarter.',
          },
          {
            title: 'Stabilize without breaking what works',
            desc: 'Small, reviewable changes, no drive-by rewrites. The app keeps serving your users the whole time; every release is small enough to roll back safely.',
          },
          {
            title: 'Hand over properly',
            desc: 'Documented setup, credentials in your hands, a clear map of the codebase, so you are never hostage to a single developer again. Ongoing maintenance only if you want it.',
          },
        ],
        proof_title: 'Not theory. Shipped work.',
        proof_medicta:
          'Medicta: a live React Native app on Google Play with real users, real bugs and no access to the original developers. Taken over, stabilized, redesigned and shipped back without a day of downtime.',
        proof_medicta_cta: 'Read the Medicta case study',
        proof_article_cta: 'My full takeover playbook (article)',
        faq_title: 'What owners of stuck projects ask me',
        cta_title: 'Tell me where it hurts',
        cta_body:
          'Send a short description of the project and its current state. I will reply with what an audit covers, what it costs, and how fast I can start, with no obligation.',
        cta_whatsapp: 'WhatsApp me now',
        cta_contact: 'Or use the contact form',
        whatsapp_message:
          'Hi Belal, I have a stuck/inherited project and I need a rescue. Can we talk?',
      },
      blog_page: {
        title: 'Writing',
        subtitle:
          'Engineering write-ups from shipped projects: the decisions, the costs, and what I would do again.',
        read: 'Read the article',
        minutes: '{{count}} min read',
        back: 'All articles',
        byline: 'Belal Nagy',
        next: 'Next article',
      },
      footer: {
        about_title: 'Belal Nagy',
        about_text: 'I build web platforms from zero, and take over existing codebases that need fixing. {{projects}} projects for {{clients}} clients across Egypt and the Gulf.',
        quick_links: 'Quick Links',
        services: 'Services',
        get_in_touch: 'Get in Touch',
        follow_me: 'Follow me on platforms',
        back_to_top: 'Back to Top'
      },
      notifications: {
        cv_success: 'CV downloaded successfully!',
        cv_error: 'Failed to download CV. Please try again.'
      },
      whatsapp: {
        aria: 'Chat on WhatsApp',
        message: "Hi Belal, I found you through your portfolio and I'd like to discuss a project."
      },
      rtl_demo: {
        label: 'Live demo',
        title: 'What actually breaks in Arabic',
        subtitle: 'Flipping a landing page to RTL is easy. This is an invoice: a table, a foreign product code, a currency pair. Switch the direction, then switch the treatment, and watch four real failures appear and disappear.',
        direction: 'Direction',
        treatment: 'Treatment',
        naive: 'Naive flip',
        correct: 'Done right',
        breaking: 'Four things are wrong right now',
        holding: 'All four hold',
        checks: {
          alignment: {
            title: 'Alignment follows the reader',
            broken: 'text-align: left is a physical direction, so the flipped layout keeps its text pinned to the old side.',
            fixed: 'Logical properties (text-start / text-end) follow the direction, so one stylesheet serves both.'
          },
          icons: {
            title: 'Directional icons mirror',
            broken: 'The "next" arrow still points right, which in an RTL reading order means backwards.',
            fixed: 'Icons that carry direction are mirrored; logos and play buttons are left alone.'
          },
          bidi: {
            title: 'Foreign runs stay intact',
            broken: 'The quantity and the product code end up side by side and read as one token, 12OIL-4471, because neither run is isolated.',
            fixed: 'A <bdi> isolates each foreign run, so the code and the number stay separate and readable.'
          },
          numerals: {
            title: 'Numbers read as numbers',
            broken: 'The columns mirror but the alignment does not, so the price column hangs off the wrong edge of the table.',
            fixed: 'Numeric cells are explicitly LTR and tabular, so the digits and the decimal never move.'
          }
        },
        sample_note: 'Sample data: a parts invoice, not a price list.',
        footnote: 'This is the same treatment that goes into the dashboards, invoices and reports on every project I ship, not just the landing page.'
      },
      uses: {
        title: 'Uses',
        subtitle: 'The tools I actually open every day, not a wishlist.',
        groups: [
          {
            heading: 'Editor & terminal',
            items: [
              'VS Code, with Vim keybindings and a dark theme that matches this site',
              'Zsh on Linux, tmux for long-running sessions',
              'Git from the command line; GitHub for review and CI'
            ]
          },
          {
            heading: 'Building',
            items: [
              'Next.js and React for anything with a front end',
              'Django and Laravel for the platforms that carry money and accreditation',
              'NestJS and Express where a Node service fits the team better',
              'Tailwind CSS, with design tokens rather than raw values'
            ]
          },
          {
            heading: 'Data & infrastructure',
            items: [
              'PostgreSQL by default; MongoDB where documents genuinely fit',
              'Redis and Celery for background work and scheduled jobs',
              'Docker for parity between my machine and production',
              'Nginx on a Linux VPS, or Vercel when the shape suits it'
            ]
          },
          {
            heading: 'Working',
            items: [
              'Notion for specs and client-facing scope',
              'Trello for milestone tracking on fixed-scope projects',
              'Figma to read designs; I build from tokens, not screenshots',
              'WhatsApp for client contact, because it is what Gulf clients actually answer'
            ]
          }
        ],
        note: 'This page changes as the work changes. If something here is out of date, the site is wrong and I want to know.'
      },
      testimonials_page: {
        title: 'Client reviews',
        subtitle: 'Every review, in full, from the freelance platforms I work through.'
      },
      engage: {
        title: 'Reactions and comments',
        reactions_label: 'React to this',
        add_reaction: 'Add your reaction',
        reactions_unavailable: 'Reactions are not available right now',
        comments_on_zero: 'No comments on {{title}}',
        comments_on_one: 'One comment on {{title}}',
        comments_on_two: 'Two comments on {{title}}',
        comments_on_few: '{{count}} comments on {{title}}',
        comments_on_many: '{{count}} comments on {{title}}',
        comments_on_other: '{{count}} comments on {{title}}',
        reactions: {
          like: 'Like',
          love: 'Love',
          fire: 'Fire',
          clap: 'Applause',
          idea: 'Insightful'
        },
        reaction_error: 'Your reaction could not be saved. Try again.',
        just_now: 'just now',
        load_error: 'More comments could not be loaded. Try again.',
        comments_count: 'Comments ({{count}})',
        empty: 'No comments yet. Be the first.',
        name: 'Your name',
        comment: 'Your comment',
        privacy: 'Your name and comment appear after review.',
        submit: 'Send comment',
        sending: 'Sending…',
        sent: 'Thanks! Your comment will appear after review.',
        more: 'Show more comments',
        errors: {
          name: 'Write a name between 2 and 40 characters, with no links.',
          text: 'Write a comment between 3 and 1000 characters.',
          links: 'Two links at most, please.',
          rate: 'You have sent a lot of comments in a short time. Try again in an hour.',
          generic: 'Something went wrong. Try again in a moment.'
        }
      },
      privacy: {
        title: 'Privacy',
        subtitle: 'What this site collects, what it does not, and who else sees it.',
        updated: 'Last updated: November 2026',
        sections: [
          {
            heading: 'The short version',
            body: 'This is a portfolio, not a product. There is no account to create, no tracking cookie, no advertising network and nothing sold or shared. The only personal data that reaches me is what you type into the contact form or a comment, or send over WhatsApp.'
          },
          {
            heading: 'The contact form',
            body: 'The form sends your name, email address and message straight to my inbox through EmailJS, which delivers it and does not use it for anything else. I keep the email so I can reply and so I have a record of the conversation. I do not add you to any mailing list.'
          },
          {
            heading: 'WhatsApp',
            body: 'The WhatsApp button opens a chat in your own WhatsApp with a message already typed. Nothing is sent until you send it, and the conversation lives in WhatsApp under their terms, not mine.'
          },
          {
            heading: 'Reactions and comments',
            body: 'Some pages, such as case studies and articles, have a reactions and comments block, with no account. The first time you react, your browser saves a random anonymous id in localStorage, along with your reactions on this device, so the same reaction is not counted twice; the server stores the reaction against a keyed hash of that id. When you comment, I store the name you give, your comment, the date and a keyed hash of your IP address (for IPv6, of its network). That hash, also used to limit reactions from one connection, only serves to stop spam and floods of messages; your IP address itself is never stored. I see every comment first: nothing appears until I approve it, and I get an email for each one. The data is kept in a Neon Postgres database. To have a comment of yours removed, email me at the address below.'
          },
          {
            heading: 'Analytics',
            body: 'Vercel Web Analytics counts page views and a few actions (a WhatsApp click, a CV download, a case study opened) so I can tell which parts of the site are useful. It is cookie-less and aggregated: it records that something happened, not who did it. There is no session recording, no heatmap and no cross-site profile.'
          },
          {
            heading: 'What stays in your browser',
            body: 'Your language and light/dark choice are stored in this site\'s own localStorage so the next visit looks the way you left it. They never leave your device and I cannot read them. Clearing site data removes them.'
          },
          {
            heading: 'Where it is hosted',
            body: 'The site runs on Vercel, which processes standard request data such as IP address and user agent in order to serve pages and protect against abuse. Fonts are served from Google Fonts.'
          },
          {
            heading: 'Your choices',
            body: 'You can ask me what I hold about you, ask for a copy, or ask me to delete it, by email, at any time, and I will act on it. Since the only record is usually an email thread, deleting it is genuinely just deleting it.'
          }
        ],
        contact_line: 'Questions about any of this: {{email}}'
      },
      teaching: {
        eyebrow: 'Teaching · ITI',
        title: 'Teaching at ITI',
        intro: 'I teach front-end development as an external instructor at ITI, the Information Technology Institute in Egypt: HTML, CSS and JavaScript, from the first tag to the DOM and browser events. More than {{students}} students have learned it with me there. These are my recorded lectures, my slides and the code we write in class, open to anyone.',
        stats: {
          courses: 'Courses',
          lectures: 'Lectures',
          decks: 'Slide decks',
          code: 'Demo and lab files'
        },
        choose_course: 'Choose a course',
        courses: {
          videos: {
            title: 'HTML, CSS and JavaScript: recorded lectures',
            short: 'Recorded lectures',
            meta: '{{count}} videos · recorded July to September 2026',
            desc: 'The front-end foundation on video: HTML4, CSS2, JavaScript (ES5) and modern JavaScript (ES6+).'
          },
          cst: {
            title: 'Client-Side Technologies (CST)',
            short: 'CST lectures',
            meta: '{{count}} lectures · 2026 Vue and React track',
            desc: 'The client-side course of the 2026 Vue and React track: eight lectures, each with its slides, the demos written in class and a lab.'
          }
        },
        sections: {
          html4: 'HTML4 fundamentals',
          css: 'CSS2 styling',
          javascript: 'JavaScript (ES5) core',
          es6: 'Modern JavaScript (ES6+)'
        },
        part: 'Part {{n}}',
        lecture: 'Lecture {{n}}',
        topics: {
          cst1: 'Client-side basics and an introduction to HTML',
          cst2: 'Tables, forms and div layout',
          cst3: 'Introduction to CSS: the cascade, specificity, selectors, the box model, display and position',
          cst4: 'Introduction to JavaScript (ES5)',
          cst5: 'Control flow and functions',
          cst6: 'Arrays and objects',
          cst7: 'The DOM',
          cst8: 'The BOM and events'
        },
        actions: {
          watch: 'Watch',
          watch_drive: 'Watch on Drive',
          now_playing: 'Playing',
          slides: 'Slides',
          demos: 'Demos & lab',
          lab_video: 'Lab video',
          open_drive: 'Open in Drive',
          whole_course: 'Whole course on Drive'
        },
        play_label: 'Play: {{name}}',
        play_drive_label: 'Watch on Drive: {{name}}',
        iframe_title: '{{name}}, a video on Google Drive',
        player_note: 'The video plays from Google Drive. Some recordings are large; if it does not start, open it in Drive.',
        player_note_phone: 'On a phone the video opens in Drive, or in the Drive app if you have it.'
      },
      cv: {
        pdf_profile: 'Full-stack software engineer based in Alexandria, Egypt, who has worked remotely with companies in Saudi Arabia, Canada and Egypt. Experienced in building web platforms from zero and taking over existing codebases that need fixing, using Next.js, React, NestJS, Laravel, Django and PostgreSQL. Sole developer of Bilqalam Institute, a production learning platform serving thousands of enrolled students, and builder of a multi-tenant LMS engine that runs three separately branded accredited platforms: Injaz, HC Holding and Mada Education. Co-founder of Indstrz, a B2B industrial procurement platform. Arabic-first, RTL interfaces in every project.',
        title: 'Curriculum vitae',
        subtitle: 'The same facts as the site, on one printable page.',
        download: 'Download PDF',
        print: 'Print',
        updated: 'Updated {{date}}',
        teaching_link: 'Recorded lectures, slides and class code',
        sections: {
          summary: 'Profile',
          highlights: 'Highlights',
          experience: 'Experience',
          education: 'Education',
          projects: 'Selected projects',
          skills: 'Skills',
          certifications: 'Certifications'
        },
        highlights: {
          delivered: '{{projects}}+ projects delivered for {{clients}}+ clients across Egypt and the Gulf',
          reviews: '100% positive client reviews on Khamsat',
          teaching: 'Taught front-end development to {{students}}+ students at ITI',
          rtl: 'Arabic and RTL shipped in every project, including financial and data-heavy interfaces'
        },
        spoken_languages_label: 'Languages',
        spoken_languages: 'Arabic (native) · English (professional)'
      },
      theme: {
        toggle: 'Switch light or dark mode'
      },
      actions: {
        contact_menu: 'Contact options'
      },
      faq: {
        title: 'Quick FAQ',
        subtitle: 'Instant answers about Belal',
        tooltip: 'How can I help you?'
      },
      // The phone shell: navigation sheet, tab bar and contact sheet.
      shell: {
        search: 'Search pages and projects',
        group_main: 'Main',
        group_more: 'More',
        theme: 'Theme',
        theme_dark: 'Dark',
        theme_light: 'Light',
        language: 'Language',
        start_project: 'Start a project',
        tab_work: 'Work',
        contact_title: 'Get in touch',
        contact_subtitle: 'A real reply within 24 hours.',
        whatsapp_hint: 'Chat with me directly',
        faq_hint: 'Answers to common questions',
        message: 'Write a message',
        message_hint: 'Tell me about your project',
        email: 'Email',
        close_contact: 'Close contact options'
      },
      // Accessible names and announcements only: none of these is visible text.
      a11y: {
        skip_to_content: 'Skip to content',
        main_nav: 'Main',
        tab_bar: 'Quick links',
        home_link: 'Belal Nagy, home',
        menu_open: 'Open menu',
        menu_close: 'Close menu',
        close_notification: 'Dismiss notification',
        faq_close: 'Close quick FAQ',
        faq_topics: 'Question topics',
        faq_conversation: 'Conversation',
        palette_results: 'Results',
        palette_count: 'Results: {{count}}',
        search_projects: 'Search projects',
        filter_projects: 'Filter projects by industry',
        projects_count: 'Projects shown: {{count}}',
        review_prev: 'Previous review',
        review_next: 'Next review',
        review_n: 'Review {{n}} of {{count}}',
        logos_pause: 'Pause the logo wall',
        logos_play: 'Play the logo wall'
      },
      // Home page sections on phones: section eyebrows and the few labels
      // the mobile layouts add.
      mHome: {
        eyebrow: {
          brands: 'Clients',
          testimonials: 'Client reviews',
          process: 'Process',
          about: 'About',
          contact: 'Start a project'
        },
        reviewers: 'Reviewers',
        contact_ways: 'Ways to reach me',
        form_title: 'Or write me a message'
      },
      // Inner pages and project UI on phones: the short labels of the
      // two-up action rows and the few controls the mobile layouts add.
      mPages: {
        case_study_short: 'Case study',
        live_short: 'Live site',
        app_store_short: 'App Store',
        source_short: 'Source',
        next_short: 'Next',
        share: 'Share',
        link_copied: 'Link copied',
        // Section eyebrows on phones, in the voice of mHome.eyebrow.
        eyebrow: {
          featured: 'Selected work',
          work: 'Portfolio',
          services: 'What I do',
          process: 'Process',
          packages: 'Packages',
          skills: 'Skills',
          certifications: 'Credentials',
          experience: 'Experience',
          suite: 'Product suite'
        }
      },
      v3_hero: {
        stage_label: 'Featured projects showcase',
        prev: 'Previous project',
        next: 'Next project',
        pause: 'Pause the showcase',
        play: 'Play the showcase',
        position: 'Project {{n}} of {{count}}'
      },
      // v3 "Depth", the project showcase (components/projects/*): the wall
      // of the other projects' covers on the home page.
      v3_projects: {
        wall_label: 'More projects from the archive',
        wall_pause: 'Pause the project wall',
        wall_play: 'Play the project wall',
        wall_skip: 'Skip the project wall'
      },
      v3_casestudy: {
        chapters: 'In this case study',
        links: 'Links',
        gallery: {
          prev: 'Previous screen',
          next: 'Next screen',
          open: '{{name}}: view large',
          dialog: '{{name}}: screens',
          track: 'Screens'
        }
      },
      // v3 "sections" stream: the few labels its components add.
      v3_sections: {
        review_more: 'Read the full review',
        review_less: 'Show less'
      },
      // v4 "call" stream: the "Book a call" sheet (components/BookCall.jsx)
      // and the WhatsApp message it writes (lib/book-call.js).
      v4_call: {
        entry: {
          title: 'Book a call',
          hint: 'Tell me the day and time you prefer. I reply on WhatsApp to agree a time.',
          // One line, for the phone contact sheet's row.
          short_hint: 'Pick a day and time',
          quiet: 'Or book a short call'
        },
        title: 'Book a short call',
        subtitle: 'Four quick answers. Your request reaches me on WhatsApp and I reply to agree a time.',
        close: 'Close the call booking',
        topic: {
          legend: 'What is the call about?',
          short: 'what the call is about',
          error: 'Choose what the call is about.',
          options: {
            platform: 'A new platform or system',
            mobile: 'A mobile app',
            rescue: 'Taking over a stuck project',
            other: 'Something else'
          }
        },
        note: {
          label: 'One line about it',
          optional: 'optional',
          placeholder: 'e.g. a booking system for a clinic'
        },
        day: {
          legend: 'Which day would you prefer?',
          short: 'a day',
          error: 'Choose a day.'
        },
        window: {
          legend: 'What time of day do you prefer?',
          short: 'a time of day',
          error: 'Choose a time of day.',
          cairo: 'Cairo time',
          yours: 'your time',
          day_before: 'the day before',
          day_after: 'the next day',
          ends_next_day: 'ends the next day',
          starts_day_before: 'starts the day before',
          options: {
            morning: 'Morning',
            afternoon: 'Afternoon',
            evening: 'Evening'
          }
        },
        name: {
          legend: 'Your name',
          short: 'your name',
          error: 'Write your name.',
          placeholder: 'So I know who is calling'
        },
        // Followed by the list of what is missing.
        missing: 'Still needed:',
        promise: 'This is a request, not a booking. The day and time are your preference: I reply within 24 hours to confirm it or suggest the nearest time I can do.',
        submit: 'Request the call on WhatsApp',
        no_whatsapp: 'No WhatsApp?',
        use_form: 'Use the contact form',
        sent: {
          title: 'One step left: press send',
          body: 'WhatsApp opens with your request written out. Send it there and I reply within 24 hours to confirm the time or suggest another.',
          preview: 'Your message',
          again: 'Open WhatsApp',
          done: 'Done'
        },
        message: {
          greeting: "Hi Belal, I found you through your portfolio and I'd like to book a short call.",
          about: 'About',
          note: 'Note',
          day: 'Preferred day',
          time: 'Preferred time',
          my_time: 'My time',
          name: 'Name',
          cairo: 'Cairo time',
          comma: ',',
          day_before: 'the day before',
          day_after: 'the next day',
          ends_next_day: 'ends the next day',
          starts_day_before: 'starts the day before'
        }
      },
      // v4 "solutions" stream: the landing pages under /solutions
      // (components/pages/SolutionPage.jsx, SolutionsIndexPage.jsx). Only the
      // labels and the short names used in lists are here; each page's own
      // copy is in src/content/solutions/<slug>.js.
      v4_solutions: {
        nav: 'Solutions',
        parts_eyebrow: 'What you get',
        proof_eyebrow: 'Proof',
        faq_eyebrow: 'Before you start',
        seen_in: 'Seen in',
        // On a case study that is proof on a solution page, before the page's name.
        from_case_study: 'Need one like this? See what I build:',
        // On /rescue, for the visitor whose project does not exist yet.
        from_rescue: 'Starting something new instead? See what I build',
        breadcrumb: 'Breadcrumb',
        pages: {
          lms: {
            name: 'An online learning platform (LMS)',
            line: 'Enrollment, video courses, exams, certificates and online payment. Proof: Bilqalam Institute, and three accredited platforms on one engine.'
          },
          gym: {
            name: 'A gym system, website and members app',
            line: 'Free-trial booking, barcode check-in, subscriptions, reports, and an app members install. Proof: OX GYM and Coach Mohamed Nasser.'
          },
          medical: {
            name: 'A clinic or medical booking app',
            line: 'Doctors, radiology, lab tests, online payment and family bookings, on Android and iPhone. Proof: Medicta.'
          }
        },
        index: {
          title: 'What do you need built?',
          subtitle: 'Systems I have already built and that run today. Pick the one closest to your business: its page shows what you get, the projects that prove it, and the questions clients ask first.',
          cta: 'See what you get',
          rescue_title: 'Take over a stuck project',
          other: 'Need something else? See all services'
        },
        services: {
          title: 'What clients ask me to build',
          subtitle: 'Three systems I have already built and that run today, each with its own page.',
          all: 'All solutions'
        }
      }
    }
};

export default en;
