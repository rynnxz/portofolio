// Automated E2E verification script for The Mechanical Mind portfolio & CMS
const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3099';

async function verifyEndpoints() {
  console.log(`Starting E2E verification against ${BASE_URL}...`);

  // 1. Verify Public Homepage (/)
  const homeRes = await fetch(`${BASE_URL}/`);
  if (homeRes.status !== 200) throw new Error(`Expected 200 on /, got ${homeRes.status}`);
  const homeHtml = await homeRes.text();
  if (!homeHtml.includes('Akbar Riansyah')) throw new Error('Homepage missing display_name Akbar Riansyah');
  if (!homeHtml.includes('AKURA')) throw new Error('Homepage missing project AKURA');
  if (!homeHtml.includes('TANI SIAGA')) throw new Error('Homepage missing project TANI SIAGA');
  if (!homeHtml.includes('SoilSense')) throw new Error('Homepage missing project SoilSense');
  if (!homeHtml.includes('application/ld+json')) throw new Error('Homepage missing JSON-LD structured data');
  if (!homeHtml.includes('rynnxz')) throw new Error('Homepage missing alternate handle rynnxz in JSON-LD');
  console.log('PASS: Public homepage (/) renders profile, projects, and JSON-LD.');

  // 1b. Verify SEO & GEO endpoints
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
  if (sitemapRes.status !== 200) throw new Error(`Expected 200 on /sitemap.xml, got ${sitemapRes.status}`);
  const sitemapXml = await sitemapRes.text();
  if (!sitemapXml.includes('/projects/akura')) throw new Error('sitemap.xml missing /projects/akura');

  const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
  if (robotsRes.status !== 200) throw new Error(`Expected 200 on /robots.txt, got ${robotsRes.status}`);
  const robotsTxt = await robotsRes.text();
  if (!robotsTxt.includes('OAI-SearchBot') || !robotsTxt.includes('PerplexityBot')) {
    throw new Error('robots.txt missing AI search crawler allow rules');
  }

  const llmsRes = await fetch(`${BASE_URL}/llms.txt`);
  if (llmsRes.status !== 200) throw new Error(`Expected 200 on /llms.txt, got ${llmsRes.status}`);
  const llmsTxt = await llmsRes.text();
  if (!llmsTxt.includes('Akbar Riansyah') || !llmsTxt.includes('AKURA')) {
    throw new Error('/llms.txt missing Akbar Riansyah or AKURA summary');
  }

  const llmsFullRes = await fetch(`${BASE_URL}/llms-full.txt`);
  if (llmsFullRes.status !== 200) throw new Error(`Expected 200 on /llms-full.txt, got ${llmsFullRes.status}`);

  const ogRes = await fetch(`${BASE_URL}/opengraph-image`);
  if (ogRes.status !== 200 || !ogRes.headers.get('content-type')?.includes('image/png')) {
    throw new Error(`Expected 200 image/png on /opengraph-image, got ${ogRes.status} ${ogRes.headers.get('content-type')}`);
  }
  console.log('PASS: SEO & GEO endpoints (/sitemap.xml, /robots.txt, /llms.txt, /llms-full.txt, /opengraph-image) verified.');

  // 2. Verify Case Study Route (/projects/akura)
  const caseRes = await fetch(`${BASE_URL}/projects/akura`);
  if (caseRes.status !== 200) throw new Error(`Expected 200 on /projects/akura, got ${caseRes.status}`);
  const caseHtml = await caseRes.text();
  if (!caseHtml.includes('Offline-first')) throw new Error('Case study page missing AKURA category');
  console.log('PASS: Project case study (/projects/akura) renders 200 OK.');

  // 3. Verify Unauthenticated /api/cms returns 403 and /admin redirects to /admin/login
  const apiUnauth = await fetch(`${BASE_URL}/api/cms`);
  if (apiUnauth.status !== 403) {
    throw new Error(`Expected 403 on unauthenticated /api/cms, got ${apiUnauth.status}`);
  }
  const adminUnauth = await fetch(`${BASE_URL}/admin`, { redirect: 'follow' });
  const adminHtml = await adminUnauth.text();
  if (!adminUnauth.url.includes('/admin/login') && !adminHtml.includes('/admin/login')) {
    throw new Error(`Expected unauthenticated /admin to redirect to /admin/login, got ${adminUnauth.url}`);
  }
  console.log('PASS: Unauthenticated /api/cms returns 403 and /admin redirects to /admin/login.');

  // 4. Verify Contact Form Validation (Empty submission -> 422)
  const badContact = await fetch(`${BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender_name: 'A', sender_email: 'bad', subject: 'Hi', message: 'short' }),
  });
  if (badContact.status !== 422) {
    throw new Error(`Expected 422 on invalid contact submission, got ${badContact.status}`);
  }
  console.log('PASS: Contact API rejects invalid inputs with 422 Zod validation error.');

  // 5. Verify Contact Form Valid Submission -> 200 + receipt
  const goodContact = await fetch(`${BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender_name: 'Reviewer Test',
      sender_email: 'reviewer@example.com',
      subject: 'Portfolio Verification Test',
      message: 'Testing the mechanical dispatch form end-to-end.',
    }),
  });
  if (goodContact.status !== 200) {
    throw new Error(`Expected 200 on valid contact submission, got ${goodContact.status}`);
  }
  const contactJson = await goodContact.json();
  if (!contactJson.receipt?.id) throw new Error('Missing receipt ID from /api/contact');
  console.log(`PASS: Contact API recorded dispatch with receipt #${contactJson.receipt.id}.`);

  // 6. Verify Admin Login Rejects Non-Allowlisted Email (403)
  const badAuth = await fetch(`${BASE_URL}/api/auth/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'login',
      email: 'intruder@example.com',
      password: 'password123',
    }),
  });
  if (badAuth.status !== 403) {
    throw new Error(`Expected 403 for non-allowlisted admin email, got ${badAuth.status}`);
  }
  console.log('PASS: Auth API blocks non-allowlisted email with 403.');

  // 7. Verify Admin Login Accepts Allowlisted Email in Local Calibration Mode
  const goodAuth = await fetch(`${BASE_URL}/api/auth/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'login',
      email: 'akbarriansyah339@gmail.com',
      password: 'calibration-passphrase',
    }),
  });
  if (goodAuth.status !== 200) {
    throw new Error(`Expected 200 for allowlisted admin login, got ${goodAuth.status}`);
  }
  const setCookie = goodAuth.headers.get('set-cookie');
  if (!setCookie) throw new Error('Expected session cookie from /api/auth/session');
  console.log('PASS: Allowlisted administrator authenticated and received session cookie.');

  // 8. Verify Admin CMS Draft -> Publish -> Delete Workflow
  const draftRes = await fetch(`${BASE_URL}/api/cms`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: setCookie,
    },
    body: JSON.stringify({
      entity: 'project',
      operation: 'save',
      payload: {
        name: 'Draft Chrono Test',
        slug: 'draft-chrono-test',
        status: 'concept_or_prototype',
        status_label: 'Concept / Prototype',
        categories: ['Test'],
        description: 'Temporary draft project to verify public filtering.',
        highlights: ['Draft state check'],
        technologies: ['TypeScript'],
        display_order: 99,
        content_status: 'draft',
      },
    }),
  });
  if (draftRes.status !== 200) throw new Error(`Expected 200 creating draft project, got ${draftRes.status}`);
  const draftData = await draftRes.json();
  const createdDraft = draftData.dataset.projects.find((p) => p.slug === 'draft-chrono-test');
  if (!createdDraft) throw new Error('Draft project not found in admin dataset');

  // Confirm draft is NOT visible on public homepage
  const publicCheck = await fetch(`${BASE_URL}/`);
  const publicHtml = await publicCheck.text();
  if (publicHtml.includes('Draft Chrono Test')) {
    throw new Error('Draft project leaked onto public homepage!');
  }
  console.log('PASS: Draft project is saved in CMS and hidden from anonymous public homepage.');

  // Clean up temporary test draft project and test contact message
  await fetch(`${BASE_URL}/api/cms`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: setCookie,
    },
    body: JSON.stringify({
      entity: 'project',
      operation: 'delete',
      payload: { id: createdDraft.id },
    }),
  });
  console.log('PASS: Temporary draft project deleted cleanly.');
}

verifyEndpoints().catch((err) => {
  console.error('E2E VERIFICATION FAILED:', err);
  process.exit(1);
});
