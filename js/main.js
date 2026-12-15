/**
 * ADARSH PANDAY - Motion Designer & Video Editor Portfolio
 * SEO-Optimized, High-End Minimalist Personal Portfolio
 * Interactive Spotlight Tracker, Media Gallery Filters, Video Lightbox Modal, and Form Handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  initSpotlightFollower();
  initNavbarScroll();
  initMobileMenu();
  initMediaGallery();
  initProjectModal();
  initContactForm();
  initSmoothScroll();
});

/* ==========================================================================
   1. Interactive Spotlight Glow Follower
   ========================================================================== */
function initSpotlightFollower() {
  const glow = document.getElementById('spotlightGlow');
  if (!glow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;
  let isMoving = false;

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isMoving) {
      isMoving = true;
      requestAnimationFrame(updateSpotlight);
    }
  }, { passive: true });

  function updateSpotlight() {
    const ease = 0.15;
    currentX += (mouseX - currentX) * ease;
    currentY += (mouseY - currentY) * ease;

    glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;

    if (Math.abs(mouseX - currentX) > 0.1 || Math.abs(mouseY - currentY) > 0.1) {
      requestAnimationFrame(updateSpotlight);
    } else {
      isMoving = false;
    }
  }

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    glow.style.opacity = '1';
  });
}

/* ==========================================================================
   2. Sticky Glass Navbar & Active Section Tracking
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    let currentId = '';
    const scrollPos = window.scrollY + 180;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   3. Mobile Navigation Drawer
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  const links = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-btn');

  if (!toggle || !drawer) return;

  function setDrawer(open) {
    if (open) {
      drawer.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    } else {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    setDrawer(!isOpen);
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      setDrawer(false);
    });
  });
}

/* ==========================================================================
   4. Media Gallery (Unified Showcase)
   ========================================================================== */
function initMediaGallery() {
  const mediaCards = document.querySelectorAll('.media-card');
  mediaCards.forEach(card => {
    card.style.display = 'flex';
  });
}

/* ==========================================================================
   5. Interactive Video Project Lightbox (Responsive Iframe Integration)
   ========================================================================== */
const PROJECTS_DATA = {
  'project-1': {
    id: 'project-1',
    title: 'Spokes Digital – European Expansion Campaign',
    client: 'Role: Motion Graphics Designer & Video Editor',
    category: 'B2B PROMOTIONAL CAMPAIGN',
    year: '2026',
    embedUrl: 'https://www.youtube-nocookie.com/embed/KTK0sIqbvaM?autoplay=1&rel=0',
    description: 'Produced a dynamic B2B promotional campaign video highlighting a digital marketing agency’s expansion into Europe and upcoming appearance at ICBC Berlin. Crafted with high-end vector animation, kinetic typography, strategic metric overlays, and seamless branding alignment.',
    services: ['High-End Vector Animation', 'Kinetic Typography', 'Strategic Metric Overlays', 'Branding Alignment', 'Video Editing'],
    metric: 'B2B Campaign // ICBC Berlin 2026'
  },
  'project-2': {
    id: 'project-2',
    title: 'GuruAi Labs – Autonomous Intelligence Promo',
    client: 'Role: Lead Motion Graphics Designer & Video Editor',
    category: 'TECH EXPLAINER & AI PROMO',
    year: '2026',
    embedUrl: 'https://www.youtube-nocookie.com/embed/DlzLvZY49vc?autoplay=1&rel=0',
    description: 'Produced a sleek, concept-driven tech promotional video for GuruAi Labs, highlighting their specialized custom AI agents and autonomous intelligence solutions for visual industries. Blends smooth vector animations, fluid brand transitions, mobile UI app mockups, and synchronized kinetic typography.',
    services: [
      'Conceptual Motion Design (2D/3D Animations & Logo Reveals)',
      'UI/UX Mobile Mockup Integration (Vertical Industry Flow)',
      'Kinetic Typography & Voiceover Pacing',
      'Brand Cohesion & Fluid Gradients'
    ],
    metric: 'Tech Explainer // 4K 60 FPS Cut'
  },
  'project-3': {
    id: 'project-3',
    title: 'Ask Bud-I – AI Virtual Budtender Promo',
    client: 'Role: Lead Motion Graphics Designer & Video Editor',
    category: 'SAAS PRODUCT & APP UI/UX PROMO',
    year: '2026',
    embedUrl: 'https://www.youtube-nocookie.com/embed/KkMcVA375fI?autoplay=1&rel=0',
    description: 'Produced a dynamic promotional and product explainer video for Ask Bud-I, an AI-powered virtual assistant and dispensary growth platform. Showcases a seamless blend of conversational chat UI simulations, mobile app mockups, and backend data analytics dashboards to highlight the product’s core capabilities.',
    services: [
      'UI/UX & Mockup Animation (Mobile Chat Interfaces & Query Flows)',
      'Kinetic Typography & Pacing (Feature Callouts & Intent Synchronization)',
      'Dashboard & Data Visualization (Administrative Analytics & Scaling Insights)',
      'Brand Cohesion (Dark-Mode Modern Tech Aesthetic)'
    ],
    metric: 'SaaS Product Promo // 1080p 60 FPS'
  },
  'project-4': {
    id: 'project-4',
    title: 'AI Minds – Autonomous Intelligence Promo',
    client: 'Role: Lead Motion Graphics Designer & Video Editor',
    category: 'SAAS EXPLAINER & AI BRAND COMMERCIAL',
    year: '2026',
    embedUrl: 'https://www.youtube-nocookie.com/embed/3ozaAHSm7u0?autoplay=1&rel=0',
    description: 'Produced a dynamic commercial and product explainer for AI Minds, highlighting their custom autonomous AI agents designed to automate customer support, sales, and e-commerce workflows. The video seamlessly blends live-action footage, dynamic UI overlays, and complex backend data representations.',
    services: [
      'Hybrid Media Integration (Live-Action Footage & App Interfaces)',
      'Kinetic Typography & Pacing (Fast-Paced Problem-Solution Hooks)',
      'Data & UI Visualization (Animated Roadmaps & Analytics Dashboards)',
      'Brand Cohesion (High-End Corporate Tech Aesthetic & Gradients)'
    ],
    metric: 'AI Commercial // 4K 60 FPS Cut'
  },
  'project-5': {
    id: 'project-5',
    title: 'Dr. Nilanjana’s Dental Care — Invisalign Open Day Reel',
    client: 'Dr. Nilanjana’s Dental Care // Role: Video Editing, Motion Typography, Pacing & Sound Sync, Layout & End-Card Design',
    category: 'SHORT-FORM SOCIAL AD / MOTION TYPOGRAPHY / BRAND PROMO',
    year: '9:16 (24s)',
    embedUrl: 'https://www.youtube-nocookie.com/embed/nhU6t0H587Y?autoplay=1&rel=0&modestbranding=1',
    isVertical: true,
    description: 'A 24-second conversion-focused vertical promotional reel created for a seasonal Invisalign Open Day event, designed to hold viewer attention through kinetic typography, rhythmic voiceover sync, and clear visual hierarchy.',
    services: [
      'Hook & Pacing: Opens immediately with bold serif typography synced to voiceover to establish the core value proposition in the first 3 seconds.',
      'Scannable Visual Hierarchy: Uses a clean light-grid background with high-contrast yellow highlight blocks and radial motion accents to make event details, free consultation perks, and the ₹15,000 offer easy to scan on mobile.',
      'Conversion End-Card: Closes with clear contact details, clinic address, and a direct booking call-to-action.',
      'Tools Used: Adobe Premiere Pro & Adobe After Effects'
    ],
    metric: '9:16 Vertical (24s) // Premiere Pro & After Effects'
  },
  'project-6': {
    id: 'project-6',
    title: 'Burgrill ("Now in Mumbai") — F&B Brand & Launch Reel',
    client: 'Burgrill (created for Servd by Swiggy) // Role: Video Editing, Pacing & Music Sync, Shot Sequencing, Brand Presentation',
    category: 'F&B / SHORT-FORM BRAND REEL / COMMERCIAL & SOCIAL VIDEO',
    year: '9:16 (30s)',
    embedUrl: 'https://www.youtube-nocookie.com/embed/J6hrOnYepPA?autoplay=1&rel=0&modestbranding=1',
    isVertical: true,
    description: 'A 30-second vertical F&B brand and launch reel for Burgrill created for Servd by Swiggy, combining store atmosphere, kitchen prep, hero food and packaging shots, and a "Burgrill now in Mumbai" end card driven by an upbeat soundtrack.',
    services: [
      'Brand & Space Intro: Establishes Burgrill\'s playful identity and "Grilled > Fried" positioning right away through storefront signage and interior wall copy.',
      'Sensory Kitchen & Menu Progression: Moves from sauce and burger assembly plus frying action into a full spread of burgers, bowls, fries, wraps, and custom packaging to build appetite and visual variety.',
      'Clean Launch Close: Finishes on a high-contrast "Burgrill now in Mumbai" closing frame paced to the track.',
      'Tools Used: Adobe Premiere Pro & Adobe After Effects'
    ],
    metric: '9:16 Vertical (30s) // Premiere Pro & After Effects'
  },
  'project-7': {
    id: 'project-7',
    title: 'Motion Graphics & Dynamic Visual Reel',
    client: 'Adarsh Panday // Role: Motion Graphics Designer & Video Editor',
    category: '9:16 VERTICAL REEL / MOTION GRAPHICS',
    year: '2026',
    embedUrl: 'https://www.youtube-nocookie.com/embed/gQ494GhoXJI?autoplay=1&rel=0&modestbranding=1',
    isVertical: true,
    description: 'A fast-paced, high-retention vertical showcase demonstrating dynamic 2D vector animations, seamless transitions, kinetic typography, beat-synced cuts, and rhythmic editorial pacing designed for modern digital feeds.',
    services: [
      'High-Impact Motion Graphics & 2D Vector Animation',
      'Kinetic Typography & Rhythmic Visual Storytelling',
      'Beat-Synced Editorial Cuts & Sound Design',
      'Tools Used: Adobe After Effects & Adobe Premiere Pro'
    ],
    metric: '9:16 Vertical Reel // 60 FPS'
  },
  'project-8': {
    id: 'project-8',
    title: 'Burgrill Mumbai Launch — Voiceover F&B & Menu Spotlight Reel',
    client: 'Burgrill (created for Servd by Swiggy) // Role: Narrative Video Editing, Motion Graphics (Intro Map & End Card), Dynamic Subtitles, A-Roll/B-Roll Pacing, Audio Mixing',
    category: 'F&B / CREATOR-LED BRAND REEL / MOTION GRAPHICS & NARRATIVE EDIT',
    year: '9:16 (58s)',
    embedUrl: 'https://www.youtube-nocookie.com/embed/os45BHdV9bM?autoplay=1&rel=0&modestbranding=1',
    isVertical: true,
    description: 'A 58-second voiceover-driven vertical brand and menu spotlight reel celebrating Burgrill’s Mumbai launch, blending a custom motion-graphic opener, creator tasting A-roll, appetizing food b-roll, and synchronized captions to sustain retention across a full-minute edit.',
    services: [
      'Motion-Graphic Hook & Close: Opens with an animated India map counter highlighting 70+ outlets before transitioning into the storefront sign, and wraps with an animated brand logo end card.',
      'Beat-Matched Menu Storytelling: Aligns voiceover callouts—from grilled burgers and bucket fries to paneer, vegan mock-meat, and high-protein rice bowls—with tight product close-ups and on-camera tasting reactions.',
      'Mobile-First Subtitles & Audio Mix: Features clean, rhythm-synced captions and balanced voiceover/music levels optimized for silent or sound-on social feeds.',
      'Tools Used: Adobe Premiere Pro & Adobe After Effects'
    ],
    metric: '9:16 Vertical (58s) // Premiere Pro & After Effects'
  },
  'project-9': {
    id: 'project-9',
    title: 'Guru AI Labs ("Revenue & Retention Suite") — Timeline & Motion Breakdown',
    client: 'Guru AI Labs (Revenue & Retention Suite) // Role: Video Editing, Motion Graphics & Compositing, Multi-Layer Timeline & Workflow',
    category: 'BEHIND-THE-SCENES / PROCESS BREAKDOWN / MOTION GRAPHICS & EXPLAINER',
    year: '58s Showcase',
    embedUrl: 'https://www.youtube-nocookie.com/embed/g_ZIeZZlWiA?autoplay=1&rel=0&modestbranding=1',
    isVertical: true,
    description: 'A 58-second behind-the-scenes timeline showcase for Guru AI Labs\' Revenue and Retention Suite, revealing how the edit and motion layers come together—from the ad-spend and checkout drop-off hook to the four AI agents (Discovery, Recovery, Post-Purchase, and Loyalty) and the guru-ailabs.com closing card.',
    services: [
      'Under-the-Hood Timeline Visibility: Pairs the visual sequence with live timeline and layer tracks so viewers can see pacing, transitions, and motion elements taking shape in real time.',
      'Structured Narrative & Agent Breakdown: Tracks the story arc from conversion drop-off into the four core AI agent modules, messaging/notification touchpoints, and final brand CTA.',
      'Cross-App Production Craft: Highlights structured editing and motion compositing across Premiere Pro and After Effects.',
      'Tools Used: Adobe Premiere Pro & Adobe After Effects'
    ],
    metric: 'Timeline & Compositing Showcase (58s) // Premiere Pro & AE'
  },
  'project-10': {
    id: 'project-10',
    title: 'Ghulmil Community — Animated Brand Intro & Logo Reveal',
    client: 'Ghulmil Community // Role: AI Animation Workflow, Kinetic Typography, Logo Reveal Animation, Final Editing & Finishing',
    category: 'BRAND INTRO / AI-ASSISTED 2D ANIMATION / MOTION GRAPHICS & LOGO STINGER',
    year: '16:9 (17s)',
    embedUrl: 'https://www.youtube-nocookie.com/embed/VQTVZIPqf1k?autoplay=1&rel=0&modestbranding=1',
    description: 'A 17-second animated brand intro and logo stinger for Ghulmil Community, combining AI-assisted flat-vector character animation with custom kinetic typography, camera pacing, and a clean logo reveal finished in After Effects and Premiere Pro.',
    services: [
      'Continuous Narrative Pan: Follows a backpacker walking past everyday scenes—cyclists, café conversations, a guitarist, and a remote worker—before arriving at the Ghulmil Community space where individual stories connect.',
      'Kinetic Typography & Pacing: Syncs progressive on-screen copy ("We all live in our own little worlds, surrounded by our own stories, passions, and interests.") with the lateral camera movement so the message reads naturally without cluttering the illustration.',
      'Hybrid AI + Post-Production Workflow: Combines AI-generated animation assets with After Effects motion design, custom "ghulmil" logo stinger animation, and Premiere Pro finishing.',
      'Tools Used: AI Animation Tools, Adobe After Effects & Adobe Premiere Pro'
    ],
    metric: '16:9 Widescreen (17s) // AI + AE & Premiere Pro'
  },
  'project-11': {
    id: 'project-11',
    title: 'Ghulmil — Bengaluru Community Launch Reel',
    client: 'Ghulmil // Role: Video Editing, Pacing & Rhythm, Dynamic Captions, Brand Framing',
    category: 'SOCIAL COMMUNITY REEL / LAUNCH PROMO / VERTICAL VIDEO',
    year: '9:16 (32s)',
    embedUrl: 'https://www.youtube-nocookie.com/embed/42oqWPQfsI0?autoplay=1&rel=0&modestbranding=1',
    isVertical: true,
    description: 'A 32-second vertical social and community launch reel for Ghulmil in Bengaluru, turning the relatable challenge of making friends in a new city into an energetic launch teaser with synced voiceover, dynamic captions, and a "coming soon" close.',
    services: [
      'Relatable Hook & Pacing: Opens on the everyday friction of building a social circle in a new city, using quick lifestyle cuts, hangout/nightlife energy, and synced voiceover to sustain attention.',
      'Dynamic Captions & Brand Framing: Combines clear, high-readability kinetic captions with the ghulmil mark and a clean "coming soon" closing card tailored for Bengaluru.',
      'Tools Used: Adobe Premiere Pro & Adobe After Effects'
    ],
    metric: '9:16 Vertical (32s) // Premiere Pro & After Effects'
  },
  'project-12': {
    id: 'project-12',
    title: 'Ghulmil — "Don\'t Repeat My Mistake" (Christmas Night Event Reel)',
    client: 'Ghulmil // Role: Video Editing, Comedy Pacing & Cut Gags, Captions & Motion Callouts, End-Card Presentation',
    category: 'SOCIAL COMMUNITY REEL / COMEDY & EVENT PROMO / SHORT-FORM VIDEO',
    year: '38s Video',
    embedUrl: 'https://www.youtube-nocookie.com/embed/89oRCsEzUDo?autoplay=1&rel=0&modestbranding=1',
    description: 'A 38-second humorous social and event reel for Ghulmil that hooks viewers with the relatable challenge of making friends in a new city via dating apps, builds comedic momentum with visual gags and chat callouts, and transitions into a Christmas Night (19th December) community event CTA.',
    services: [
      'Hook & Comedic Pacing: Opens directly on "Don\'t repeat my mistake" and leans into relatable storytelling, reaction cuts, and a Dora punchline to keep retention high through the reveal.',
      'Motion Callouts & Brand Identity: Combines synced subtitles, chat-bubble graphics, and a consistent top-right ghulmil mark before landing on a festive "ghulmil christmas night — 19th December" closing screen with "Comment IN for details" and "Link in bio" prompts.',
      'Tools Used: Adobe Premiere Pro & Adobe After Effects'
    ],
    metric: 'Short-Form Social Video (38s) // Premiere Pro & AE'
  },
  'project-13': {
    id: 'project-13',
    title: 'Beyond the Surface — Ghat Visual Essay',
    client: 'Role: Concept & Direction, Filming & Shot Selection, Video Editing, Pacing & Subtitles',
    category: 'VISUAL ESSAY / DOCUMENTARY & ATMOSPHERIC SHORT / STORYTELLING',
    year: '16:9 (47s)',
    embedUrl: 'https://www.youtube-nocookie.com/embed/bEpmRJoWu88?autoplay=1&rel=0&modestbranding=1',
    description: 'A 47-second horizontal visual essay set along the ghats, pairing quiet observational footage and a contemplative Hindi voiceover with subtle captions to reflect on depth, perception, and seeing beyond surface appearances.',
    services: [
      'Contemplative Pacing & Tone: Uses unhurried shots and deliberate transitions to let the spoken reflection and ambient mood breathe without rushing the viewer.',
      'Thematic Visual Progression: Moves from riverfront stillness and water scenes through ghat life, temple/mural imagery, and a slow tilt up a wall mural into a gentle fade-out.',
      'Clean Subtitle Integration: Keeps captions understated and legible so the visuals and voiceover remain the emotional center.',
      'Tools Used: Adobe Premiere Pro & DaVinci Resolve'
    ],
    metric: '16:9 Widescreen (47s) // Premiere Pro & DaVinci Resolve'
  }
};

function initProjectModal() {
  const modal = document.getElementById('mediaModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const backdrop = document.getElementById('modalBackdrop');
  const cards = document.querySelectorAll('.media-card');
  const modalInquireBtn = document.getElementById('modalInquireBtn');

  const modalVideoIframe = document.getElementById('modalVideoIframe');
  const modalTitle = document.getElementById('modalTitle');
  const modalClient = document.getElementById('modalClient');
  const modalCategory = document.getElementById('modalCategory');
  const modalYear = document.getElementById('modalYear');
  const modalDescription = document.getElementById('modalDescription');
  const modalServices = document.getElementById('modalServices');
  const modalMetric = document.getElementById('modalMetric');

  const prevBtn = document.getElementById('prevProjectBtn');
  const nextBtn = document.getElementById('nextProjectBtn');

  const projectIds = Object.keys(PROJECTS_DATA);
  let currentIndex = 0;

  function loadProject(id) {
    const data = PROJECTS_DATA[id];
    if (!data) return;

    currentIndex = projectIds.indexOf(id);

    const videoWrapper = document.querySelector('.responsive-video-wrapper');
    const modalDialog = document.querySelector('.modal-dialog');

    if (data.isVertical) {
      if (videoWrapper) videoWrapper.classList.add('is-vertical');
      if (modalDialog) modalDialog.classList.add('modal-vertical');
    } else {
      if (videoWrapper) videoWrapper.classList.remove('is-vertical');
      if (modalDialog) modalDialog.classList.remove('modal-vertical');
    }

    if (modalVideoIframe) {
      modalVideoIframe.src = data.embedUrl;
    }

    if (modalTitle) modalTitle.textContent = data.title;
    if (modalClient) modalClient.textContent = data.client;
    if (modalCategory) modalCategory.textContent = data.category;
    if (modalYear) modalYear.textContent = data.year;
    if (modalDescription) modalDescription.textContent = data.description;
    if (modalMetric) modalMetric.textContent = data.metric;

    if (modalServices) {
      modalServices.innerHTML = '';
      data.services.forEach(s => {
        const li = document.createElement('li');
        li.textContent = s;
        modalServices.appendChild(li);
      });
    }
  }

  function openModal(id) {
    loadProject(id);
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Stop video/audio immediately by clearing the iframe src
    if (modalVideoIframe) {
      modalVideoIframe.src = '';
    }
    const videoWrapper = document.querySelector('.responsive-video-wrapper');
    const modalDialog = document.querySelector('.modal-dialog');
    if (videoWrapper) videoWrapper.classList.remove('is-vertical');
    if (modalDialog) modalDialog.classList.remove('modal-vertical');
  }

  // Click & Enter key event triggers on cards
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      if (id) openModal(id);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const id = card.getAttribute('data-id');
        if (id) openModal(id);
      }
    });
  });

  // Modal Inquire Button: close modal and navigate to contact form
  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', (e) => {
      closeModal();
    });
  }

  // Navigation Arrows in Modal
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex - 1 + projectIds.length) % projectIds.length;
      loadProject(projectIds[currentIndex]);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % projectIds.length;
      loadProject(projectIds[currentIndex]);
    });
  }

  // Close triggers
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // Keyboard accessibility: Escape to close, arrows to cycle
  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
    if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
  });
}

/* ==========================================================================
   6. Minimal Contact Form & Interaction
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const serviceChips = document.querySelectorAll('#serviceChips .chip');
  const budgetPills = document.querySelectorAll('#budgetPills .budget-pill');
  const submitBtn = document.getElementById('submitBtn');
  const toast = document.getElementById('toastNotification');

  serviceChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
    });
  });

  budgetPills.forEach(pill => {
    pill.addEventListener('click', () => {
      budgetPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    const messageInput = document.getElementById('userMessage');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    if (nameError) nameError.textContent = '';
    if (emailError) emailError.textContent = '';
    if (messageError) messageError.textContent = '';

    let isValid = true;

    if (!nameInput.value.trim()) {
      if (nameError) nameError.textContent = 'Please enter your name.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      if (emailError) emailError.textContent = 'Please provide an email address.';
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      if (emailError) emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!messageInput.value.trim()) {
      if (messageError) messageError.textContent = 'Please tell me about your project or brief.';
      isValid = false;
    }

    if (!isValid) return;

    // Collect active chips & budget
    const selectedServices = [];
    serviceChips.forEach(chip => {
      if (chip.classList.contains('active')) {
        selectedServices.push(chip.getAttribute('data-service') || chip.textContent.trim());
      }
    });

    let selectedBudget = '₹15k – ₹40k';
    const activeBudgetPill = document.querySelector('#budgetPills .budget-pill.active');
    if (activeBudgetPill) {
      selectedBudget = activeBudgetPill.getAttribute('data-budget') || activeBudgetPill.textContent.trim();
    }

    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span>`;

    const accessKeyInput = document.getElementById('formAccessKey');
    const accessKey = (accessKeyInput && accessKeyInput.value.trim()) || '7ac69fe8-457e-4a24-9cdf-741a0567d50d';

    // If an Access Key (Web3Forms) is provided, send real API POST request
    if (accessKey && accessKey !== 'YOUR_ACCESS_KEY_HERE') {
      const formData = new FormData(form);
      if (!formData.get('access_key')) {
        formData.append('access_key', accessKey);
      }
      formData.append('services', selectedServices.join(', '));
      formData.append('budget', selectedBudget);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;

        if (data.success) {
          const firstName = nameInput.value.trim().split(' ')[0];
          form.reset();
          if (accessKeyInput) accessKeyInput.value = accessKey;
          resetPillsAndChips();
          showToast(
            `Message Delivered, ${firstName}!`,
            `Your project inquiry has been sent straight to Adarsh's personal inbox.`
          );
        } else {
          fallbackMailto();
        }
      })
      .catch(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        fallbackMailto();
      });
    } else {
      // Fallback: Open pre-formatted email directly to adarshanilpanday@gmail.com
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        fallbackMailto();
      }, 500);
    }

    function fallbackMailto() {
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const msg = messageInput.value.trim();
      const servicesStr = selectedServices.join(', ') || 'Video Editing';

      const subject = encodeURIComponent(`Project Inquiry: ${servicesStr} from ${name}`);
      const body = encodeURIComponent(
        `Hi Adarsh,\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Requirement: ${servicesStr}\n` +
        `Estimated Budget: ${selectedBudget}\n\n` +
        `Project Brief:\n${msg}\n\n` +
        `Sent via Portfolio Contact Form`
      );

      // Open email composer directly
      window.location.href = `mailto:adarshanilpanday@gmail.com?subject=${subject}&body=${body}`;

      showToast(
        `Opening Your Email Client...`,
        `Your message details are pre-filled for adarshanilpanday@gmail.com. Simply click Send!`
      );
    }

    function resetPillsAndChips() {
      serviceChips.forEach((chip, idx) => {
        chip.classList.toggle('active', idx === 0);
      });
      budgetPills.forEach((pill, idx) => {
        pill.classList.toggle('active', idx === 1);
      });
    }
  });

  function showToast(title, msg) {
    if (!toast) return;
    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');

    if (toastTitle) toastTitle.textContent = title;
    if (toastMessage) toastMessage.textContent = msg;

    toast.classList.add('active');

    setTimeout(() => {
      toast.classList.remove('active');
    }, 5000);
  }
}

/* ==========================================================================
   7. Smooth Scroll Navigation Helpers
   ========================================================================== */
function initSmoothScroll() {
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
        // Update URL hash without abrupt jumping
        history.pushState(null, '', targetId);
      }
    });
  });
}
