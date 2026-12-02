-- Seed file: supabase/seed.sql
-- Source of truth: profile.json (Never invent missing facts, metrics, or proficiency percentages)

-- 1. Seed initial administrator allowlist entry from profile.json email
INSERT INTO public.admin_users (email, role, is_active)
VALUES ('akbarriansyah339@gmail.com', 'super_admin', true)
ON CONFLICT (email) DO NOTHING;

-- 2. Seed Profile
INSERT INTO public.profiles (
  id,
  display_name,
  display_name_confirmed,
  professional_title,
  tagline,
  short_bio,
  extended_bio,
  location,
  positioning,
  personality,
  brand_tone,
  interests,
  proficiency_note,
  content_status
)
VALUES (
  '11111111-1111-4111-8111-111111111101',
  'Akbar Riansyah',
  true,
  'Developer & Creative Technology Explorer',
  'Building, exploring, and experimenting with technology.',
  'A software development student and technology enthusiast interested in building useful digital products and exploring software, AI, IoT, and creative technology.',
  'A developer who enjoys learning, building practical products, and experimenting across software and emerging technologies. Currently studying Teknologi Rekayasa Perangkat Lunak (TRPL) at Politeknik Wilmar Bisnis Indonesia while exploring web applications, Flutter mobile systems, computer vision workflows, and ESP-based embedded hardware.',
  'Indonesia',
  'A developer who enjoys learning, building practical products, and experimenting across software and emerging technologies.',
  ARRAY['Curious', 'Experimental', 'Practical', 'Creative', 'Builder-minded'],
  ARRAY['Modern', 'Confident', 'Curious', 'Human', 'Not overly corporate'],
  ARRAY[
    'Software Development',
    'Web Development',
    'Artificial Intelligence',
    'Internet of Things',
    'Computer Vision',
    'Creative Coding',
    '3D Web Experiences',
    'Pixel Art',
    'Technology Experimentation'
  ],
  'These technologies have been used, studied, or explored. Do not claim mastery or invent proficiency ratings.',
  'published'
)
ON CONFLICT (id) DO NOTHING;

-- 3. Seed Site Settings
INSERT INTO public.site_settings (
  id,
  site_name,
  site_tagline,
  creative_thesis,
  hero_headline,
  hero_subheadline,
  hero_cta_primary_label,
  hero_cta_primary_url,
  hero_cta_secondary_label,
  hero_cta_secondary_url,
  enable_power_on_intro,
  enable_3d_scene,
  featured_project_slugs,
  meta_title,
  meta_description,
  navigation_items,
  content_status
)
VALUES (
  '11111111-1111-4111-8111-111111111102',
  'The Mechanical Mind',
  'Everything has a mechanism.',
  'A premium mechanical instrument transformed into a personal developer portfolio.',
  'Akbar Riansyah',
  'Developer & Creative Technology Explorer. Building, exploring, and experimenting with software, AI, IoT, and creative technology.',
  'View Projects',
  '#inventions',
  'Tech Stack',
  '#mechanism',
  false,
  true,
  ARRAY['akura', 'tani-siaga', 'soilsense'],
  'Akbar Riansyah (rynnxz) | Software Developer Portfolio',
  'Portofolio resmi Akbar Riansyah (rynnxz), mahasiswa Teknologi Rekayasa Perangkat Lunak (TRPL) dan pengembang web, Flutter, AI/Computer Vision, serta IoT di Indonesia.',
  '[
    {"label": "About", "href": "#core", "code": "01"},
    {"label": "Skills", "href": "#mechanism", "code": "02"},
    {"label": "Projects", "href": "#inventions", "code": "03"},
    {"label": "Experiments", "href": "#workshop", "code": "04"},
    {"label": "Education", "href": "#journey", "code": "05"},
    {"label": "Contact", "href": "#contact", "code": "06"}
  ]'::jsonb,
  'published'
)
ON CONFLICT (id) DO NOTHING;

-- 4. Seed Skill Categories
INSERT INTO public.skill_categories (id, slug, name, code, description, display_order, content_status)
VALUES
  ('22222222-2222-4222-8222-222222222201', 'web', 'Web Engineering', 'SYS-01', 'Frontend architecture, App Router interfaces, styling systems, and choreographed web motion.', 1, 'published'),
  ('22222222-2222-4222-8222-222222222202', 'application-development', 'Application Development', 'SYS-02', 'Cross-platform mobile and tablet software built for responsive offline-first operation.', 2, 'published'),
  ('22222222-2222-4222-8222-222222222203', 'backend-and-database', 'Backend & Database', 'SYS-03', 'Relational, document, and headless content stores supporting application persistence.', 3, 'published'),
  ('22222222-2222-4222-8222-222222222204', 'ai-and-computer-vision', 'AI & Computer Vision', 'SYS-04', 'Object detection training pipelines, dataset curation, and edge model inference.', 4, 'published'),
  ('22222222-2222-4222-8222-222222222205', 'iot-and-hardware', 'IoT & Embedded Hardware', 'SYS-05', 'Microcontroller telemetry, environmental sensing, and physical-digital instrumentation.', 5, 'published'),
  ('22222222-2222-4222-8222-222222222206', 'creative-technology', 'Creative Technology & 3D', 'SYS-06', 'Real-time WebGL rendering, 3D modeling, and interactive spatial experiences.', 6, 'published')
ON CONFLICT (slug) DO NOTHING;

-- 5. Seed Skills
INSERT INTO public.skills (category_id, name, description, exposure_context, display_order, content_status)
VALUES
  ('22222222-2222-4222-8222-222222222201', 'React', 'Component-driven UI construction and state management.', 'Used in web projects and interactive interfaces', 1, 'published'),
  ('22222222-2222-4222-8222-222222222201', 'Next.js', 'Full-stack React framework with App Router and server rendering.', 'Used in Arrienty Academy and portfolio architecture', 2, 'published'),
  ('22222222-2222-4222-8222-222222222201', 'Tailwind CSS', 'Utility-first styling and custom design token systems.', 'Used across web interfaces', 3, 'published'),
  ('22222222-2222-4222-8222-222222222201', 'Framer Motion', 'Declarative UI transitions and layout choreography.', 'Explored for interactive component motion', 4, 'published'),
  ('22222222-2222-4222-8222-222222222201', 'GSAP', 'Timeline-based animation and ScrollTrigger synchronization.', 'Used for scroll-driven mechanical choreography', 5, 'published'),
  ('22222222-2222-4222-8222-222222222202', 'Flutter', 'Cross-platform toolkit for tablet and mobile interfaces.', 'Used in AKURA point-of-sale concept', 1, 'published'),
  ('22222222-2222-4222-8222-222222222202', 'Dart', 'Typed language powering Flutter application logic.', 'Used in AKURA mobile and tablet workflows', 2, 'published'),
  ('22222222-2222-4222-8222-222222222203', 'Firebase', 'Cloud services, authentication, and backup synchronization.', 'Explored for AKURA cloud backup and licensing concepts', 1, 'published'),
  ('22222222-2222-4222-8222-222222222203', 'MongoDB', 'Document-oriented NoSQL database storage.', 'Studied and explored in backend development', 2, 'published'),
  ('22222222-2222-4222-8222-222222222203', 'Sanity', 'Structured headless CMS for editorial publishing.', 'Used in Arrienty Academy content initiative', 3, 'published'),
  ('22222222-2222-4222-8222-222222222203', 'MySQL', 'Relational database design and SQL querying.', 'Studied in software engineering coursework and projects', 4, 'published'),
  ('22222222-2222-4222-8222-222222222204', 'YOLO', 'Real-time object detection architecture.', 'Used in TANI SIAGA chili disease detection workflow', 1, 'published'),
  ('22222222-2222-4222-8222-222222222204', 'Ultralytics', 'Training and evaluation pipeline for YOLO vision models.', 'Used for model training in TANI SIAGA', 2, 'published'),
  ('22222222-2222-4222-8222-222222222204', 'Roboflow', 'Dataset annotation, preprocessing, and augmentation workflow.', 'Used for Capsicum annuum L. dataset curation', 3, 'published'),
  ('22222222-2222-4222-8222-222222222204', 'TensorFlow Lite', 'On-device model quantization and mobile inference exploration.', 'Explored for mobile-oriented detection deployment', 4, 'published'),
  ('22222222-2222-4222-8222-222222222205', 'ESP32', 'Dual-core Wi-Fi and Bluetooth microcontroller platform.', 'Explored in SoilSense smart soil analyzer concept', 1, 'published'),
  ('22222222-2222-4222-8222-222222222205', 'ESP8266', 'Compact Wi-Fi microcontroller for sensor nodes.', 'Explored in SoilSense IoT telemetry prototyping', 2, 'published'),
  ('22222222-2222-4222-8222-222222222205', 'IoT Sensors', 'Analog and digital environmental sensing (pH, EC/TDS, moisture).', 'Explored for agricultural soil observation', 3, 'published'),
  ('22222222-2222-4222-8222-222222222205', 'Embedded Systems', 'Hardware-software integration and microcontroller interfacing.', 'Studied and explored across IoT experiments', 4, 'published'),
  ('22222222-2222-4222-8222-222222222206', 'Three.js', 'WebGL scene graph, materials, lighting, and procedural 3D geometry.', 'Used for interactive 3D web experiences', 1, 'published'),
  ('22222222-2222-4222-8222-222222222206', 'React Three Fiber', 'Declarative React reconciler for Three.js scenes.', 'Used in The Mechanical Mind 3D assembly', 2, 'published'),
  ('22222222-2222-4222-8222-222222222206', 'WebGL', 'Hardware-accelerated browser graphics rendering.', 'Explored for shader and 3D canvas work', 3, 'published'),
  ('22222222-2222-4222-8222-222222222206', 'Blender', '3D modeling, mesh preparation, and material study.', 'Explored for 3D asset creation', 4, 'published')
ON CONFLICT (category_id, name) DO NOTHING;

-- 6. Seed Projects from profile.json
INSERT INTO public.projects (
  slug,
  name,
  status,
  status_label,
  categories,
  description,
  case_study_body,
  role_and_contribution,
  highlights,
  technologies,
  public_url,
  repository_url,
  cover_image,
  gallery,
  publishing_note,
  is_featured,
  display_order,
  content_status
)
VALUES
  (
    'akura',
    'AKURA',
    'in_development',
    'In Development',
    ARRAY['Flutter', 'Point of Sale', 'Offline-first'],
    'An offline-first point-of-sale application concept for coffee shops, warkop, and small businesses (UMKM).',
    'AKURA is designed around the practical operational constraints of independent coffee shops, warkop, and small food and beverage businesses (UMKM) where internet connectivity can be intermittent. The architecture prioritizes local transaction reliability first, paired with a tablet-friendly cashier layout, barcode scanning support, and a manual QRIS payment confirmation flow. Cloud backup and licensing mechanisms are being explored via Firebase.',
    'Product Concept & Application Developer',
    ARRAY[
      'Flutter-based application',
      'Designed for small food and beverage businesses',
      'Barcode scanning',
      'Tablet-friendly interface',
      'Manual QRIS payment workflow',
      'Cloud backup and licensing concepts'
    ],
    ARRAY['Flutter', 'Dart', 'Firebase'],
    NULL,
    NULL,
    '/images/projects/akura-schematic.svg',
    ARRAY[]::TEXT[],
    'Confirm the final product name and distinguish implemented features from planned features.',
    true,
    1,
    'published'
  ),
  (
    'tani-siaga',
    'TANI SIAGA',
    'research_and_development',
    'Research & Development',
    ARRAY['Artificial Intelligence', 'Computer Vision', 'Agriculture'],
    'A chili plant disease detection project using computer vision, focused on Capsicum annuum L.',
    'TANI SIAGA explores applied computer vision for agricultural diagnostics on chili plants (Capsicum annuum L.). The research and development workflow covers dataset preparation and annotation through Roboflow, object detection training with Ultralytics YOLO, and quantization exploration with TensorFlow Lite to support mobile-oriented field inspection.',
    'Computer Vision Researcher & Developer',
    ARRAY[
      'YOLO-based detection workflow',
      'Roboflow dataset workflow',
      'Ultralytics model training',
      'TensorFlow Lite deployment exploration',
      'Mobile-oriented detection experience'
    ],
    ARRAY['Python', 'YOLO', 'Ultralytics', 'Roboflow', 'TensorFlow Lite'],
    NULL,
    NULL,
    '/images/projects/tani-siaga-schematic.svg',
    ARRAY[]::TEXT[],
    'Only publish validated metrics and confirmed supported disease classes.',
    true,
    2,
    'published'
  ),
  (
    'soilsense',
    'SoilSense',
    'concept_or_prototype',
    'Concept / Prototype',
    ARRAY['IoT', 'Agriculture', 'Embedded Systems'],
    'A smart soil analyzer concept combining sensors and IoT to observe soil conditions.',
    'SoilSense investigates how low-cost microcontrollers (ESP32 and ESP8266) can interface with agricultural probes to observe soil pH, electrical conductivity (EC / TDS), and moisture levels. The prototype concept pairs hardware telemetry with a structured pipeline for AI-assisted crop and soil care recommendations.',
    'IoT Hardware & Systems Explorer',
    ARRAY[
      'ESP32 / ESP8266 exploration',
      'Soil pH sensing',
      'EC / TDS sensing',
      'Soil moisture sensing',
      'AI-assisted recommendations concept'
    ],
    ARRAY['ESP32', 'ESP8266', 'IoT Sensors'],
    NULL,
    NULL,
    '/images/projects/soilsense-schematic.svg',
    ARRAY[]::TEXT[],
    'Clearly distinguish planned features from implemented prototype capabilities.',
    true,
    3,
    'published'
  ),
  (
    'arrienty-digital-kreatif',
    'Arrienty Digital Kreatif',
    'brand_or_initiative',
    'Brand / Initiative',
    ARRAY['Digital Products', 'Web Development', 'Creative Technology'],
    'A technology and digital creative brand associated with product and web development activities.',
    'Arrienty Digital Kreatif serves as a creative umbrella for independent web development, digital product exploration, and interactive technology experiments.',
    'Founder & Developer',
    ARRAY[
      'Independent digital product umbrella',
      'Web development and interactive design exploration',
      'Creative technology identity'
    ],
    ARRAY['Web Development'],
    NULL,
    NULL,
    '/images/projects/arrienty-digital-schematic.svg',
    ARRAY[]::TEXT[],
    NULL,
    false,
    4,
    'published'
  ),
  (
    'arrienty-academy',
    'Arrienty Academy',
    'content_initiative',
    'Content Initiative',
    ARRAY['Education', 'Web Development', 'Digital Content'],
    'A blog and educational content initiative focused on sharing knowledge.',
    'Arrienty Academy is an educational publishing initiative built with Next.js and Sanity CMS to document technical notes, software development lessons, and structured learning resources.',
    'Creator & Technical Writer',
    ARRAY[
      'Structured educational articles and technical notes',
      'Next.js frontend architecture',
      'Sanity headless CMS content modeling'
    ],
    ARRAY['Next.js', 'Sanity'],
    NULL,
    NULL,
    '/images/projects/arrienty-academy-schematic.svg',
    ARRAY[]::TEXT[],
    NULL,
    false,
    5,
    'published'
  )
ON CONFLICT (slug) DO NOTHING;

-- 7. Seed Experiments (The Workshop) grounded strictly in profile.json interests & exposure
INSERT INTO public.experiments (
  slug,
  title,
  domain,
  summary,
  technical_notes,
  technologies,
  status_label,
  display_order,
  content_status
)
VALUES
  (
    'tflite-edge-vision-pipeline',
    'Edge Vision Model Export & Mobile Inference Study',
    'Computer Vision',
    'Exploring the conversion of Ultralytics YOLO models into TensorFlow Lite formats for offline mobile plant inspection.',
    'Focused on balancing input resolution, quantization constraints, and bounding-box post-processing for Capsicum annuum L. leaf imagery.',
    ARRAY['YOLO', 'Ultralytics', 'Roboflow', 'TensorFlow Lite'],
    'R&D Exploration',
    1,
    'published'
  ),
  (
    'esp-soil-telemetry-bus',
    'Multi-Probe Soil Telemetry Calibration',
    'IoT & Embedded Systems',
    'Investigating analog and digital signal reading across soil moisture, EC/TDS, and pH probes on ESP32 and ESP8266 boards.',
    'Studying voltage divider scaling, ADC reading stability, and serial-to-Wi-Fi telemetry framing for prototype agricultural nodes.',
    ARRAY['ESP32', 'ESP8266', 'IoT Sensors', 'Embedded Systems'],
    'Prototype Study',
    2,
    'published'
  ),
  (
    'procedural-webgl-mechanisms',
    'Procedural Mechanical Escapements in WebGL',
    '3D Web Experiences & Creative Coding',
    'Building real-time involute gear trains, pistons, and metallic shaders in Three.js and React Three Fiber synchronized with GSAP ScrollTrigger.',
    'Combines procedural tooth geometry with physically based metallic roughness, subtle surface wear, and reduced-motion fallbacks.',
    ARRAY['Three.js', 'React Three Fiber', 'WebGL', 'GSAP', 'Blender'],
    'Active Lab',
    3,
    'published'
  ),
  (
    'pixel-art-and-visual-studies',
    'Pixel Art & Tactile Interface Studies',
    'Creative Technology',
    'Experimenting with low-resolution pixel art aesthetics alongside precision analog instrument UI patterns.',
    'Exploring how crisp pixel grids and mechanical dial typography inform readable, high-character digital interfaces.',
    ARRAY['Pixel Art', 'Creative Coding', 'Tailwind CSS', 'Framer Motion'],
    'Ongoing Exploration',
    4,
    'published'
  )
ON CONFLICT (slug) DO NOTHING;

-- 8. Seed Education from profile.json
INSERT INTO public.education (
  id,
  institution,
  program,
  degree_or_level,
  current_semester,
  status,
  location,
  description,
  publish_approved,
  display_order,
  content_status
)
VALUES (
  '33333333-3333-4333-8333-333333333301',
  'Politeknik Wilmar Bisnis Indonesia',
  'Teknologi Rekayasa Perangkat Lunak (TRPL)',
  'Applied Bachelor / Vocational Software Engineering',
  3,
  'Student',
  'Indonesia',
  'Currently in Semester 3 studying software engineering, application development, databases, and applied computing while building software, AI, and IoT projects.',
  true,
  1,
  'published'
)
ON CONFLICT (id) DO NOTHING;

-- 9. Seed Social Links from profile.json
INSERT INTO public.social_links (platform, label, handle, url, is_primary, display_order, content_status)
VALUES
  ('email', 'Email', 'akbarriansyah339@gmail.com', 'mailto:akbarriansyah339@gmail.com', true, 1, 'published'),
  ('github', 'GitHub', 'rynnxz', 'https://github.com/rynnxz', true, 2, 'published'),
  ('linkedin', 'LinkedIn', 'akbar-riansyah', 'https://www.linkedin.com/in/akbar-riansyah/', true, 3, 'published'),
  ('instagram', 'Instagram', '@rynndev_', 'https://www.instagram.com/rynndev_/', false, 4, 'published');
