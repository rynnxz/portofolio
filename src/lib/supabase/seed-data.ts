import profileJson from '../../../profile.json';
import type {
  EducationRecord,
  ExperimentRecord,
  ExperienceRecord,
  MediaAssetRecord,
  PortfolioDataset,
  ProfileRecord,
  ProjectDevelopmentStatus,
  ProjectRecord,
  SiteSettingsRecord,
  SkillCategoryRecord,
  SocialLinkRecord,
} from '@/types/cms';

const INITIAL_TIMESTAMP = '2026-11-02T15:00:00.000Z';

const COVER_MAP: Record<string, string> = {
  akura: '/images/projects/akura-schematic.svg',
  'tani-siaga': '/images/projects/tani-siaga-schematic.svg',
  soilsense: '/images/projects/soilsense-schematic.svg',
  'arrienty-digital-kreatif': '/images/projects/arrienty-digital-schematic.svg',
  'arrienty-academy': '/images/projects/arrienty-academy-schematic.svg',
};

const CASE_STUDY_MAP: Record<string, { role: string; body: string; highlights?: string[] }> = {
  akura: {
    role: 'Product Concept & Application Developer',
    body: 'AKURA is an offline-first point-of-sale application concept tailored for coffee shops, warkop, and small food and beverage businesses (UMKM). Built with Flutter and Dart, the design focuses on reliable local order capture on tablets, barcode scanning, and a manual QRIS payment verification workflow, while exploring cloud backup and licensing concepts with Firebase.',
  },
  'tani-siaga': {
    role: 'Computer Vision Researcher & Developer',
    body: 'TANI SIAGA is a research and development project applying computer vision to detect diseases on chili plants (Capsicum annuum L.). The workflow integrates dataset curation and preprocessing in Roboflow, object detection training with Ultralytics YOLO in Python, and TensorFlow Lite deployment exploration for mobile-oriented field inspection.',
  },
  soilsense: {
    role: 'IoT Hardware & Systems Explorer',
    body: 'SoilSense is a smart soil analyzer concept and hardware prototype exploration combining ESP32 and ESP8266 microcontrollers with environmental probes. It observes soil pH, electrical conductivity (EC / TDS), and soil moisture levels to form the basis for AI-assisted crop care recommendations.',
  },
  'arrienty-digital-kreatif': {
    role: 'Founder & Developer',
    body: 'Arrienty Digital Kreatif is a technology and digital creative brand associated with independent product exploration, web development, and interactive digital craftsmanship.',
    highlights: [
      'Independent digital product umbrella',
      'Web development and interactive design exploration',
      'Creative technology identity',
    ],
  },
  'arrienty-academy': {
    role: 'Creator & Technical Writer',
    body: 'Arrienty Academy is a blog and educational content initiative built with Next.js and Sanity CMS, dedicated to documenting technical explorations and sharing software development knowledge.',
    highlights: [
      'Structured educational articles and technical notes',
      'Next.js frontend architecture',
      'Sanity headless CMS content modeling',
    ],
  },
};

export function createInitialSeedDataset(): Omit<PortfolioDataset, 'storageMode' | 'isPreviewMode'> {
  const profile: ProfileRecord = {
    id: '11111111-1111-4111-8111-111111111101',
    display_name: profileJson.public_identity.display_name,
    display_name_confirmed: true,
    professional_title: profileJson.public_identity.professional_title,
    tagline: profileJson.public_identity.tagline,
    short_bio: profileJson.public_identity.short_bio,
    extended_bio:
      'A developer who enjoys learning, building practical products, and experimenting across software and emerging technologies. Currently studying Teknologi Rekayasa Perangkat Lunak (TRPL) at Politeknik Wilmar Bisnis Indonesia while exploring web applications, Flutter mobile systems, computer vision workflows, and ESP-based embedded hardware.',
    location: profileJson.public_identity.location,
    avatar_url: null,
    positioning: profileJson.personal_brand.positioning,
    personality: [...profileJson.personal_brand.personality],
    brand_tone: [...profileJson.personal_brand.brand_tone],
    interests: [...profileJson.interests],
    proficiency_note: profileJson.technical_exposure.proficiency_note,
    content_status: 'published',
    updated_at: INITIAL_TIMESTAMP,
  };

  const siteSettings: SiteSettingsRecord = {
    id: '11111111-1111-4111-8111-111111111102',
    site_name: profileJson.personal_brand.visual_direction.concept_name,
    site_tagline: profileJson.personal_brand.visual_direction.tagline,
    creative_thesis: profileJson.personal_brand.visual_direction.creative_thesis,
    hero_headline: profileJson.public_identity.display_name,
    hero_subheadline: `${profileJson.public_identity.professional_title}. ${profileJson.public_identity.tagline}`,
    hero_cta_primary_label: 'View Projects',
    hero_cta_primary_url: '#inventions',
    hero_cta_secondary_label: 'Tech Stack',
    hero_cta_secondary_url: '#mechanism',
    enable_power_on_intro: false,
    enable_3d_scene: true,
    featured_project_slugs: ['akura', 'tani-siaga', 'soilsense'],
    meta_title: `${profileJson.public_identity.display_name} (rynnxz) | Software Developer Portfolio`,
    meta_description:
      'Portofolio resmi Akbar Riansyah (rynnxz), mahasiswa Teknologi Rekayasa Perangkat Lunak (TRPL) dan pengembang web, Flutter, AI/Computer Vision, serta IoT di Indonesia.',
    og_image_url: null,
    favicon_url: '/favicon.svg',
    canonical_url: 'https://rynnxz.my.id',
    navigation_items: [
      { label: 'About', href: '#core', code: '01' },
      { label: 'Skills', href: '#mechanism', code: '02' },
      { label: 'Projects', href: '#inventions', code: '03' },
      { label: 'Experiments', href: '#workshop', code: '04' },
      { label: 'Education', href: '#journey', code: '05' },
      { label: 'Contact', href: '#contact', code: '06' },
    ],
    content_status: 'published',
    updated_at: INITIAL_TIMESTAMP,
  };

  const projects: ProjectRecord[] = profileJson.projects.map((p, index) => {
    const extra = CASE_STUDY_MAP[p.slug];
    return {
      id: `44444444-4444-4444-8444-44444444440${index + 1}`,
      slug: p.slug,
      name: p.name,
      status: p.status as ProjectDevelopmentStatus,
      status_label: p.status_label,
      categories: [...p.categories],
      description: p.description,
      case_study_body: extra?.body ?? p.description,
      role_and_contribution: extra?.role ?? 'Developer & Explorer',
      highlights: 'highlights' in p && Array.isArray(p.highlights) ? [...p.highlights] : (extra?.highlights ?? []),
      technologies: [...p.technologies],
      public_url: p.public_url,
      repository_url: p.repository_url,
      cover_image: p.cover_image ?? COVER_MAP[p.slug] ?? null,
      gallery: Array.isArray(p.gallery) ? [...p.gallery] : [],
      publishing_note: 'publishing_note' in p && typeof p.publishing_note === 'string' ? p.publishing_note : null,
      is_featured: index < 3,
      display_order: index + 1,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    };
  });

  const categoryDefs: Array<{
    id: string;
    slug: string;
    name: string;
    code: string;
    description: string;
    metaphor: string;
    items: Array<{ name: string; description: string; context: string }>;
  }> = [
    {
      id: '22222222-2222-4222-8222-222222222201',
      slug: 'web',
      name: 'Web Engineering',
      code: 'SYS-01',
      description: 'Frontend architecture, App Router interfaces, styling systems, and choreographed web motion.',
      metaphor: 'Primary Mainspring & Drive Train',
      items: profileJson.technical_exposure.web.map((name) => ({
        name,
        description:
          name === 'React'
            ? 'Component-driven UI construction and state management.'
            : name === 'Next.js'
              ? 'Full-stack React framework with App Router and server rendering.'
              : name === 'Tailwind CSS'
                ? 'Utility-first styling and custom design token systems.'
                : name === 'Framer Motion'
                  ? 'Declarative UI transitions and layout choreography.'
                  : 'Timeline-based animation and ScrollTrigger synchronization.',
        context: 'Web application and interactive interface development',
      })),
    },
    {
      id: '22222222-2222-4222-8222-222222222202',
      slug: 'application-development',
      name: 'Application Development',
      code: 'SYS-02',
      description: 'Cross-platform mobile and tablet software built for responsive offline-first operation.',
      metaphor: 'Planetary Gear Assembly',
      items: profileJson.technical_exposure.application_development.map((name) => ({
        name,
        description:
          name === 'Flutter'
            ? 'Cross-platform UI toolkit for tablet and mobile interfaces.'
            : 'Typed client language powering Flutter application workflows.',
        context: 'Used in AKURA point-of-sale application concept',
      })),
    },
    {
      id: '22222222-2222-4222-8222-222222222203',
      slug: 'backend-and-database',
      name: 'Backend & Database',
      code: 'SYS-03',
      description: 'Relational, document, and headless content stores supporting application persistence.',
      metaphor: 'Ratchet Wheel & Pawl Indexing',
      items: profileJson.technical_exposure.backend_and_database.map((name) => ({
        name,
        description:
          name === 'Firebase'
            ? 'Cloud services, authentication, and backup synchronization.'
            : name === 'MongoDB'
              ? 'Document-oriented NoSQL data storage.'
              : name === 'Sanity'
                ? 'Structured headless CMS for editorial publishing.'
                : 'Relational database modeling and SQL querying.',
        context: 'Application persistence and content storage',
      })),
    },
    {
      id: '22222222-2222-4222-8222-222222222204',
      slug: 'ai-and-computer-vision',
      name: 'AI & Computer Vision',
      code: 'SYS-04',
      description: 'Object detection training pipelines, dataset curation, and edge model inference.',
      metaphor: 'Optical Aperture & Escapement Regulator',
      items: profileJson.technical_exposure.ai_and_computer_vision.map((name) => ({
        name,
        description:
          name === 'YOLO'
            ? 'Real-time object detection neural architecture.'
            : name === 'Ultralytics'
              ? 'Training and evaluation pipeline for YOLO vision models.'
              : name === 'Roboflow'
                ? 'Dataset annotation, preprocessing, and augmentation workflow.'
                : 'On-device model quantization and mobile inference exploration.',
        context: 'Used in TANI SIAGA Capsicum annuum L. disease detection R&D',
      })),
    },
    {
      id: '22222222-2222-4222-8222-222222222205',
      slug: 'iot-and-hardware',
      name: 'IoT & Embedded Hardware',
      code: 'SYS-05',
      description: 'Microcontroller telemetry, environmental sensing, and physical-digital instrumentation.',
      metaphor: 'Reciprocating Piston & Transducer Bridge',
      items: profileJson.technical_exposure.iot_and_hardware.map((name) => ({
        name,
        description:
          name === 'ESP32'
            ? 'Dual-core Wi-Fi and Bluetooth microcontroller platform.'
            : name === 'ESP8266'
              ? 'Compact Wi-Fi microcontroller for telemetry nodes.'
              : name === 'IoT Sensors'
                ? 'Environmental probes for soil pH, EC/TDS, and moisture sensing.'
                : 'Hardware-software integration and microcontroller interfacing.',
        context: 'Explored in SoilSense smart soil analyzer concept',
      })),
    },
    {
      id: '22222222-2222-4222-8222-222222222206',
      slug: 'creative-technology',
      name: 'Creative Technology & 3D',
      code: 'SYS-06',
      description: 'Real-time WebGL rendering, 3D modeling, and interactive spatial experiences.',
      metaphor: 'Balance Wheel & Gyroscopic Tourbillon',
      items: profileJson.technical_exposure.creative_technology.map((name) => ({
        name,
        description:
          name === 'Three.js'
            ? 'WebGL scene graph, materials, lighting, and procedural 3D geometry.'
            : name === 'React Three Fiber'
              ? 'Declarative React reconciler for Three.js scenes.'
              : name === 'WebGL'
                ? 'Hardware-accelerated browser graphics rendering.'
                : '3D mesh modeling, scene composition, and material study.',
        context: 'Interactive 3D web experiences and spatial scrollytelling',
      })),
    },
  ];

  const skillCategories: SkillCategoryRecord[] = categoryDefs.map((cat, idx) => ({
    id: cat.id,
    slug: cat.slug,
    name: cat.name,
    code: cat.code,
    description: cat.description,
    mechanical_metaphor: cat.metaphor,
    display_order: idx + 1,
    content_status: 'published',
    updated_at: INITIAL_TIMESTAMP,
    skills: cat.items.map((skill, sIdx) => ({
      id: `55555555-5555-4555-8555-55555555${idx + 1}0${sIdx + 1}`,
      category_id: cat.id,
      name: skill.name,
      description: skill.description,
      exposure_context: skill.context,
      display_order: sIdx + 1,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    })),
  }));

  const experiments: ExperimentRecord[] = [
    {
      id: '66666666-6666-4666-8666-666666666601',
      slug: 'tflite-edge-vision-pipeline',
      title: 'Edge Vision Model Export & Mobile Inference Study',
      domain: 'Computer Vision',
      summary:
        'Exploring the conversion of Ultralytics YOLO models into TensorFlow Lite formats for offline mobile plant inspection.',
      technical_notes:
        'Focused on balancing input resolution, quantization constraints, and bounding-box post-processing for Capsicum annuum L. leaf imagery.',
      technologies: ['YOLO', 'Ultralytics', 'Roboflow', 'TensorFlow Lite'],
      status_label: 'R&D Exploration',
      external_url: null,
      repository_url: null,
      display_order: 1,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
    {
      id: '66666666-6666-4666-8666-666666666602',
      slug: 'esp-soil-telemetry-bus',
      title: 'Multi-Probe Soil Telemetry Calibration',
      domain: 'IoT & Embedded Systems',
      summary:
        'Investigating analog and digital signal reading across soil moisture, EC/TDS, and pH probes on ESP32 and ESP8266 boards.',
      technical_notes:
        'Studying voltage divider scaling, ADC reading stability, and serial-to-Wi-Fi telemetry framing for prototype agricultural nodes.',
      technologies: ['ESP32', 'ESP8266', 'IoT Sensors', 'Embedded Systems'],
      status_label: 'Prototype Study',
      external_url: null,
      repository_url: null,
      display_order: 2,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
    {
      id: '66666666-6666-4666-8666-666666666603',
      slug: 'procedural-webgl-mechanisms',
      title: 'Procedural Mechanical Escapements in WebGL',
      domain: '3D Web Experiences & Creative Coding',
      summary:
        'Building real-time involute gear trains, pistons, and metallic shaders in Three.js and React Three Fiber synchronized with GSAP ScrollTrigger.',
      technical_notes:
        'Combines procedural tooth geometry with physically based metallic roughness, subtle surface wear, and reduced-motion fallbacks.',
      technologies: ['Three.js', 'React Three Fiber', 'WebGL', 'GSAP', 'Blender'],
      status_label: 'Active Lab',
      external_url: null,
      repository_url: null,
      display_order: 3,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
    {
      id: '66666666-6666-4666-8666-666666666604',
      slug: 'pixel-art-and-visual-studies',
      title: 'Pixel Art & Tactile Interface Studies',
      domain: 'Creative Technology',
      summary:
        'Experimenting with low-resolution pixel art aesthetics alongside precision analog instrument UI patterns.',
      technical_notes:
        'Exploring how crisp pixel grids and mechanical dial typography inform readable, high-character digital interfaces.',
      technologies: ['Pixel Art', 'Creative Coding', 'Tailwind CSS', 'Framer Motion'],
      status_label: 'Ongoing Exploration',
      external_url: null,
      repository_url: null,
      display_order: 4,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
  ];

  // No employment history is invented per profile.json rules
  const experiences: ExperienceRecord[] = [];

  const education: EducationRecord[] = [
    {
      id: '33333333-3333-4333-8333-333333333301',
      institution: profileJson.public_identity.education.institution,
      program: profileJson.public_identity.education.program,
      degree_or_level: 'Applied Bachelor / Vocational Software Engineering',
      current_semester: profileJson.public_identity.education.current_semester,
      status: profileJson.public_identity.education.status,
      location: profileJson.public_identity.location,
      start_year: null,
      end_year: null,
      description:
        'Currently in Semester 3 studying software engineering, application development, databases, and applied computing while building software, AI, and IoT projects.',
      publish_approved: true,
      display_order: 1,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
  ];

  const igHandle = profileJson.contact_and_social.instagram;
  const igClean = igHandle.replace(/^@/, '');

  const socialLinks: SocialLinkRecord[] = [
    {
      id: '77777777-7777-4777-8777-777777777701',
      platform: 'email',
      label: 'Email',
      handle: profileJson.contact_and_social.email,
      url: `mailto:${profileJson.contact_and_social.email}`,
      is_primary: true,
      display_order: 1,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
    {
      id: '77777777-7777-4777-8777-777777777702',
      platform: 'github',
      label: 'GitHub',
      handle: 'rynnxz',
      url: profileJson.contact_and_social.github,
      is_primary: true,
      display_order: 2,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
    {
      id: '77777777-7777-4777-8777-777777777703',
      platform: 'linkedin',
      label: 'LinkedIn',
      handle: 'akbar-riansyah',
      url: profileJson.contact_and_social.linkedin,
      is_primary: true,
      display_order: 3,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
    {
      id: '77777777-7777-4777-8777-777777777704',
      platform: 'instagram',
      label: 'Instagram',
      handle: igHandle,
      url: `https://www.instagram.com/${igClean}/`,
      is_primary: false,
      display_order: 4,
      content_status: 'published',
      updated_at: INITIAL_TIMESTAMP,
    },
  ];

  const mediaAssets: MediaAssetRecord[] = [
    {
      id: '88888888-8888-4888-8888-888888888801',
      file_name: 'akura-schematic.svg',
      storage_path: 'schematics/akura-schematic.svg',
      public_url: '/images/projects/akura-schematic.svg',
      mime_type: 'image/svg+xml',
      size_bytes: 2840,
      alt_text: 'AKURA POS system technical schematic showing tablet terminal, barcode laser, and offline storage gear',
      width: 1200,
      height: 750,
      created_at: INITIAL_TIMESTAMP,
    },
    {
      id: '88888888-8888-4888-8888-888888888802',
      file_name: 'tani-siaga-schematic.svg',
      storage_path: 'schematics/tani-siaga-schematic.svg',
      public_url: '/images/projects/tani-siaga-schematic.svg',
      mime_type: 'image/svg+xml',
      size_bytes: 2690,
      alt_text: 'TANI SIAGA chili plant leaf detection schematic with YOLO bounding reticle and neural pipeline',
      width: 1200,
      height: 750,
      created_at: INITIAL_TIMESTAMP,
    },
    {
      id: '88888888-8888-4888-8888-888888888803',
      file_name: 'soilsense-schematic.svg',
      storage_path: 'schematics/soilsense-schematic.svg',
      public_url: '/images/projects/soilsense-schematic.svg',
      mime_type: 'image/svg+xml',
      size_bytes: 2410,
      alt_text: 'SoilSense smart soil analyzer schematic with ESP32 microcontroller and triple soil probes',
      width: 1200,
      height: 750,
      created_at: INITIAL_TIMESTAMP,
    },
    {
      id: '88888888-8888-4888-8888-888888888804',
      file_name: 'arrienty-digital-schematic.svg',
      storage_path: 'schematics/arrienty-digital-schematic.svg',
      public_url: '/images/projects/arrienty-digital-schematic.svg',
      mime_type: 'image/svg+xml',
      size_bytes: 1620,
      alt_text: 'Arrienty Digital Kreatif geometric compass schematic',
      width: 1200,
      height: 750,
      created_at: INITIAL_TIMESTAMP,
    },
    {
      id: '88888888-8888-4888-8888-888888888805',
      file_name: 'arrienty-academy-schematic.svg',
      storage_path: 'schematics/arrienty-academy-schematic.svg',
      public_url: '/images/projects/arrienty-academy-schematic.svg',
      mime_type: 'image/svg+xml',
      size_bytes: 1980,
      alt_text: 'Arrienty Academy Sanity CMS and Next.js educational folio schematic',
      width: 1200,
      height: 750,
      created_at: INITIAL_TIMESTAMP,
    },
  ];

  return {
    profile,
    siteSettings,
    projects,
    skillCategories,
    experiments,
    experiences,
    education,
    socialLinks,
    mediaAssets,
    contactMessages: [],
  };
}
