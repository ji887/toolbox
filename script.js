// Tool Database
const toolsDatabase = [
    // Writing Tools
    { 
        id: 1, 
        name: 'ChatGPT', 
        category: 'writing', 
        icon: '🤖', 
        description: 'AI-powered conversational assistant for any task', 
        longDescription: 'OpenAI\'s flagship language model that can chat, write code, compose text, and analyze documents. It provides human-like conversational responses and adapts to user instructions.',
        tags: ['Chat', 'Writing', 'AI'], 
        rating: 4.9, 
        url: 'https://chatgpt.com',
        features: ['Real-time context memory', 'Advanced coding & debugging', 'DALL-E 3 image generation access'],
        playgroundType: 'chat'
    },
    { 
        id: 2, 
        name: 'Jasper AI', 
        category: 'writing', 
        icon: '✨', 
        description: 'AI content creator for blogs, ads, and marketing', 
        longDescription: 'Jasper is a specialized copywriter tool that generates blog posts, marketing emails, social media captions, and ad copies matching your company brand tone.',
        tags: ['Content', 'Marketing'], 
        rating: 4.7, 
        url: 'https://www.jasper.ai',
        features: ['Brand Voice guidelines training', 'Multi-member workspace collaboration', 'SEO optimization integrations'],
        playgroundType: 'chat'
    },
    { 
        id: 3, 
        name: 'Copy.ai', 
        category: 'writing', 
        icon: '📝', 
        description: 'Generate marketing copy in seconds', 
        longDescription: 'An automated copywriting platform designed to solve writer\'s block. Perfect for generating quick slogans, social media posts, and product descriptions.',
        tags: ['Copy', 'Marketing'], 
        rating: 4.5, 
        url: 'https://www.copy.ai',
        features: ['90+ copywriting templates', 'One-click email workflows', 'Structured content editor workspace'],
        playgroundType: 'chat'
    },
    { 
        id: 4, 
        name: 'Writesonic', 
        category: 'writing', 
        icon: '✍️', 
        description: 'AI writer for blogs, ads, emails, and more', 
        longDescription: 'Writesonic generates articles, landing pages, and Google ads with integrated SEO parameters. Includes Photosonic for generating blog graphics.',
        tags: ['Writing', 'Content'], 
        rating: 4.6, 
        url: 'https://writesonic.com',
        features: ['Built-in keyword integration helper', 'Chatsonic conversational assistant', 'Content rewriter and expander tools'],
        playgroundType: 'chat'
    },

    // SEO Tools
    { 
        id: 5, 
        name: 'Ahrefs', 
        category: 'seo', 
        icon: '🔗', 
        description: 'Complete SEO toolset for keyword research', 
        longDescription: 'A premier web analytics platform that tracks backlink profiles, domain authority, organic search performance, and competitor website keywords.',
        tags: ['SEO', 'Analytics'], 
        rating: 4.8, 
        url: 'https://ahrefs.com',
        features: ['Site Explorer backlink indexer', 'Keywords Explorer volume analyzer', 'Automated site audit scanner'],
        playgroundType: 'seo'
    },
    { 
        id: 6, 
        name: 'SEMrush', 
        category: 'seo', 
        icon: '📈', 
        description: 'All-in-one marketing platform for SEO', 
        longDescription: 'An industry standard dashboard offering competitive research, domain comparisons, keyword tracking, and backlink auditing tools.',
        tags: ['SEO', 'Marketing'], 
        rating: 4.8, 
        url: 'https://www.semrush.com',
        features: ['Competitor traffic analytics data', 'On-page SEO recommendations engine', 'PPC advertising campaign planning'],
        playgroundType: 'seo'
    },
    { 
        id: 7, 
        name: 'Ubersuggest', 
        category: 'seo', 
        icon: '🔍', 
        description: 'SEO and content marketing platform', 
        longDescription: 'Neil Patel\'s SEO utility offering low-difficulty keyword opportunities, competitor traffic maps, and easy site auditing.',
        tags: ['SEO', 'Keywords'], 
        rating: 4.4, 
        url: 'https://neilpatel.com/ubersuggest/',
        features: ['Keyword ideas generator', 'Top pages traffic analyzer', 'Backlink checkers and reports'],
        playgroundType: 'seo'
    },
    { 
        id: 8, 
        name: 'Surfer SEO', 
        category: 'seo', 
        icon: '🏄', 
        description: 'Optimize content for search engines', 
        longDescription: 'Surfer SEO analyzes search engine results pages to provide real-time guidance on keyword frequency, word count, and article headings.',
        tags: ['SEO', 'Content'], 
        rating: 4.7, 
        url: 'https://surferseo.com',
        features: ['Content Score analyzer', 'Brief and outline generator', 'Keyword cluster mapper'],
        playgroundType: 'seo'
    },

    // Image Tools
    { 
        id: 9, 
        name: 'Canva', 
        category: 'image', 
        icon: '🎨', 
        description: 'Create beautiful designs with easy-to-use templates', 
        longDescription: 'A graphic design platform with pre-built social layout grids, fonts, stock illustrations, and new generative AI Magic tools.',
        tags: ['Design', 'Graphics'], 
        rating: 4.8, 
        url: 'https://www.canva.com',
        features: ['Drag-and-drop workspace timeline', 'Magic Write copywriter generator', 'Background remover & image generator'],
        playgroundType: 'image'
    },
    { 
        id: 10, 
        name: 'Midjourney', 
        category: 'image', 
        icon: '🖼️', 
        description: 'AI image generator for creating stunning visuals', 
        longDescription: 'A state-of-the-art text-to-image generator operating on Discord. It produces hyper-realistic, stylistic, and abstract illustrations.',
        tags: ['AI', 'Images'], 
        rating: 4.9, 
        url: 'https://www.midjourney.com',
        features: ['Hyper-detailed illustration styles', 'Prompt tweaking parameters (--v 6)', 'Upscaler and variation editor'],
        playgroundType: 'image'
    },
    { 
        id: 11, 
        name: 'Leonardo AI', 
        category: 'image', 
        icon: '🌟', 
        description: 'Generative AI for images and art creation', 
        longDescription: 'A studio-grade creative suite for drawing. Leonardo lets creators fine-tune custom AI models and generate high-fidelity gaming assets.',
        tags: ['AI', 'Art'], 
        rating: 4.7, 
        url: 'https://leonardo.ai',
        features: ['AI Canvas inpainting and outpainting', 'Custom model training workspace', 'Real-time Canvas sketches to art'],
        playgroundType: 'image'
    },
    { 
        id: 12, 
        name: 'Remove.bg', 
        category: 'image', 
        icon: '🎯', 
        description: 'Remove image backgrounds automatically', 
        longDescription: 'A targeted single-purpose tool that extracts subjects from photos, leaving a transparent background with precise hair/edge masks.',
        tags: ['Images', 'Editing'], 
        rating: 4.6, 
        url: 'https://www.remove.bg',
        features: ['Automatic subject detection', 'Transparent background output', 'Image upload drag drop area'],
        playgroundType: 'bg-remover'
    },

    // Video Tools
    { 
        id: 13, 
        name: 'Runway ML', 
        category: 'video', 
        icon: '🎬', 
        description: 'AI-powered video editing and generation', 
        longDescription: 'A pioneer in Generative Video. Runway ML enables Text-to-Video and Image-to-Video renders with depth maps, motion brush, and camera tracks.',
        tags: ['Video', 'AI'], 
        rating: 4.8, 
        url: 'https://runwayml.com',
        features: ['Gen-2 cinematic video generator', 'Motion Brush vector animator', 'Frame interpolation slow-mo renders'],
        playgroundType: 'video'
    },
    { 
        id: 14, 
        name: 'Pictory', 
        category: 'video', 
        icon: '📹', 
        description: 'Create videos from scripts automatically', 
        longDescription: 'Pictory converts blog articles, scripts, and long Zoom calls into short social reels with auto subtitles and stock video overlays.',
        tags: ['Video', 'Content'], 
        rating: 4.5, 
        url: 'https://pictory.ai',
        features: ['Text-to-Video blog reel maker', 'Auto captions & subtitle editor', 'Highlight reel clipper from recordings'],
        playgroundType: 'video'
    },
    { 
        id: 15, 
        name: 'Synthesia', 
        category: 'video', 
        icon: '🎥', 
        description: 'Create AI videos with digital avatars', 
        longDescription: 'Synthesia generates professional videos featuring digital actors reading script text, suitable for corporate training and marketing.',
        tags: ['Video', 'AI'], 
        rating: 4.7, 
        url: 'https://www.synthesia.io',
        features: ['140+ diverse human avatars', 'Text-to-Speech in 120+ languages', 'Custom company avatar creation'],
        playgroundType: 'video'
    },
    { 
        id: 16, 
        name: 'CapCut', 
        category: 'video', 
        icon: '✂️', 
        description: 'Free video editor with AI features', 
        longDescription: 'ByteDance\'s popular editing workspace. Features smart templates, voice-to-text captions, keyframe animations, and video filters.',
        tags: ['Video', 'Editing'], 
        rating: 4.6, 
        url: 'https://www.capcut.com',
        features: ['Smart auto subtitle generator', 'Transition and overlay assets', 'Speed curve control timeline'],
        playgroundType: 'video'
    },

    // Audio Tools
    { 
        id: 17, 
        name: 'ElevenLabs', 
        category: 'audio', 
        icon: '🎙️', 
        description: 'AI voice generation and text-to-speech', 
        longDescription: 'ElevenLabs delivers ultra-realistic speech synthesis with natural cadence, emotional inflections, and instant voice cloning capabilities.',
        tags: ['Audio', 'Voice'], 
        rating: 4.8, 
        url: 'https://elevenlabs.io',
        features: ['Speech-to-Speech voice changer', 'Voice cloning from sample audio', 'Long-form document reader synthesis'],
        playgroundType: 'voice'
    },
    { 
        id: 18, 
        name: 'Murf AI', 
        category: 'audio', 
        icon: '🔊', 
        description: 'Create realistic voiceovers with AI', 
        longDescription: 'Murf AI supplies curated professional voiceovers for e-learning, advertisements, and product demos with audio syncing.',
        tags: ['Audio', 'Voice'], 
        rating: 4.6, 
        url: 'https://murf.ai',
        features: ['Pitch & emphasis customization', 'Multi-speaker video editor timelines', 'Background music library mixer'],
        playgroundType: 'voice'
    },
    { 
        id: 19, 
        name: 'Descript', 
        category: 'audio', 
        icon: '📻', 
        description: 'Audio and video editing with transcription', 
        longDescription: 'A collaborative recording workspace. Editing the transcribed text script automatically clips the underlying audio waveform.',
        tags: ['Audio', 'Editing'], 
        rating: 4.7, 
        url: 'https://www.descript.com',
        features: ['Overdub synthetic voice synthesis', 'Filler word remover (um, uh)', 'Eye contact modifier corrector'],
        playgroundType: 'voice'
    },
    { 
        id: 20, 
        name: 'Speechify', 
        category: 'audio', 
        icon: '📢', 
        description: 'Text-to-speech with natural voices', 
        longDescription: 'Speechify reads PDF books, documents, and web pages aloud, designed to assist with speed reading and learning accessibility.',
        tags: ['Audio', 'Voice'], 
        rating: 4.5, 
        url: 'https://speechify.com',
        features: ['High-speed playback (up to 4.5x)', 'Premium celebrity narration voices', 'OCR document scanner parser'],
        playgroundType: 'voice'
    },

    // Developer Tools
    { 
        id: 21, 
        name: 'GitHub Copilot', 
        category: 'developer', 
        icon: '💻', 
        description: 'AI code suggestions and auto-complete', 
        longDescription: 'A cloud-based AI programmer partner that suggests lines of code, whole methods, and generates unit tests inside your IDE.',
        tags: ['Code', 'AI'], 
        rating: 4.9, 
        url: 'https://github.com/features/copilot',
        features: ['Multi-language coding assistant', 'Contextual code chat support', 'Fast automated unit testing'],
        playgroundType: 'code'
    },
    { 
        id: 22, 
        name: 'Replit AI', 
        category: 'developer', 
        icon: '⚙️', 
        description: 'AI-powered IDE and code collaboration', 
        longDescription: 'Replit\'s cloud IDE features code autocomplete, error troubleshooting, code explanations, and rapid server deployments.',
        tags: ['Code', 'Development'], 
        rating: 4.6, 
        url: 'https://replit.com',
        features: ['Explain Code interactive modules', 'Debugger & package auto installer', 'Instant web app servers deploy'],
        playgroundType: 'code'
    },
    { 
        id: 23, 
        name: 'Codeium', 
        category: 'developer', 
        icon: '🚀', 
        description: 'Free AI code completion tool', 
        longDescription: 'An independent developer tool offering rapid autocompletion, repository searching, and developer chats supporting 70+ languages.',
        tags: ['Code', 'AI'], 
        rating: 4.7, 
        url: 'https://codeium.com',
        features: ['Free forever individual tier', 'Super fast autocomplete latency', 'Integrated web repository search'],
        playgroundType: 'code'
    },
    { 
        id: 24, 
        name: 'Tabnine', 
        category: 'developer', 
        icon: '📱', 
        description: 'AI-powered code completion for any language', 
        longDescription: 'A secure developer assistant that runs models locally or in private clouds, ensuring strict enterprise code safety.',
        tags: ['Code', 'IDE'], 
        rating: 4.6, 
        url: 'https://www.tabnine.com',
        features: ['Local offline model capabilities', 'Enterprise code privacy compliance', 'Visual Studio / JetBrains plugins'],
        playgroundType: 'code'
    },

    // Marketing Tools
    { 
        id: 25, 
        name: 'Mailchimp', 
        category: 'marketing', 
        icon: '📧', 
        description: 'Email marketing and automation platform', 
        longDescription: 'An email marketing platform featuring automated contact management, newsletter templates, and click-through analysis dashboards.',
        tags: ['Email', 'Marketing'], 
        rating: 4.6, 
        url: 'https://mailchimp.com',
        features: ['Audience segmenting engine', 'Visual email template builder', 'Newsletter campaign analytics graphs'],
        playgroundType: 'marketing'
    },
    { 
        id: 26, 
        name: 'HubSpot', 
        category: 'marketing', 
        icon: '🎯', 
        description: 'All-in-one CRM and marketing platform', 
        longDescription: 'A client relationship manager that tracks customer deals, inbound marketing campaigns, sales workflows, and support tickets.',
        tags: ['CRM', 'Marketing'], 
        rating: 4.7, 
        url: 'https://www.hubspot.com',
        features: ['Lead generation popups & forms', 'Unified sales deal flow pipelines', 'Detailed funnel metrics reporting'],
        playgroundType: 'marketing'
    },
    { 
        id: 27, 
        name: 'Notion AI', 
        category: 'marketing', 
        icon: '📋', 
        description: 'AI-powered workspace for teams', 
        longDescription: 'Notion\'s integrated AI assistant helps summarize documentation databases, translate pages, draft notes, and correct layouts.',
        tags: ['Productivity', 'AI'], 
        rating: 4.8, 
        url: 'https://www.notion.so',
        features: ['One-click document summaries', 'Meeting note action item extraction', 'Style and tone adjustment tools'],
        playgroundType: 'chat'
    },
    { 
        id: 28, 
        name: 'AdCreative AI', 
        category: 'marketing', 
        icon: '📢', 
        description: 'Generate AI ads in seconds', 
        longDescription: 'AdCreative generates high-converting visual banners and copywriting headlines matching brand guideline hex codes.',
        tags: ['Ads', 'Marketing'], 
        rating: 4.5, 
        url: 'https://www.adcreative.ai',
        features: ['Fast social banner generation', 'Ad copy generator engine', 'Competitor creative analysis data'],
        playgroundType: 'marketing'
    },

    // Productivity Tools
    { 
        id: 29, 
        name: 'Notion', 
        category: 'productivity', 
        icon: '📝', 
        description: 'All-in-one workspace for notes and docs', 
        longDescription: 'A block-based productivity layout tool that allows databases, project wikis, checklists, and calendars to integrate into one workspace.',
        tags: ['Notes', 'Productivity'], 
        rating: 4.8, 
        url: 'https://www.notion.so',
        features: ['Database relationship structures', 'Modular block-based layouts', 'Real-time collaborative wikis'],
        playgroundType: 'marketing'
    },
    { 
        id: 30, 
        name: 'Trello', 
        category: 'productivity', 
        icon: '📌', 
        description: 'Visual project management and task tracking', 
        longDescription: 'A classic Kanban board organizer where cards represent deliverables that transition between progress lists (To-Do, Active, Done).',
        tags: ['Project', 'Management'], 
        rating: 4.7, 
        url: 'https://trello.com',
        features: ['Kanban card checklists & tags', 'Butler visual automation triggers', 'Team activity audit trails'],
        playgroundType: 'marketing'
    },
    { 
        id: 31, 
        name: 'ClickUp', 
        category: 'productivity', 
        icon: '✅', 
        description: 'Advanced task and project management', 
        longDescription: 'A dense project suite consolidating team dashboards, document catalogs, goal trackers, and active tasks in a single client view.',
        tags: ['Tasks', 'Management'], 
        rating: 4.6, 
        url: 'https://clickup.com',
        features: ['Gantt & timeline project mapping', 'Team workload allocation logs', 'Built-in time trackers & widgets'],
        playgroundType: 'marketing'
    },
    { 
        id: 32, 
        name: 'Grammarly', 
        category: 'productivity', 
        icon: '✔️', 
        description: 'AI writing assistant and proofreader', 
        longDescription: 'A writing utility check checker that highlights grammar mistakes, spelling, run-on sentences, and suggests tone edits in real-time.',
        tags: ['Writing', 'AI'], 
        rating: 4.8, 
        url: 'https://www.grammarly.com',
        features: ['Real-time word checker popups', 'Plagiarism index analysis engine', 'GrammarlyGO generative outline writer'],
        playgroundType: 'chat'
    },

    // Extra / Hardcoded tools to add database consistency
    {
        id: 33,
        name: 'Claude AI',
        category: 'writing',
        icon: '🧠',
        description: 'Advanced AI assistant from Anthropic',
        longDescription: 'Anthropic\'s conversational model focusing on safety, high-context logical tasks, coding assistance, and massive document analytics.',
        tags: ['Chat', 'Writing', 'AI'],
        rating: 4.9,
        url: 'https://claude.ai',
        features: ['Huge document context window', 'Highly precise coding output', 'Constructive logical brainstorming'],
        playgroundType: 'chat'
    },
    {
        id: 34,
        name: 'Gemini AI',
        category: 'writing',
        icon: '♊',
        description: 'Google\'s multimodal conversational assistant',
        longDescription: 'Google\'s flagship AI product integrated directly into Search, YouTube, and Google Workspace applications. Capable of multimodal queries.',
        tags: ['Chat', 'AI', 'Google'],
        rating: 4.7,
        url: 'https://gemini.google.com',
        features: ['Google Workspace live integrations', 'Multimodal (Image/Text) analysis', 'Fast draft generations'],
        playgroundType: 'chat'
    },
    {
        id: 35,
        name: 'Perplexity AI',
        category: 'seo',
        icon: '🔍',
        description: 'AI-powered conversational search engine',
        longDescription: 'A real-time searching assistant that processes queries, scrapes search results, and outputs well-structured reports with full citations.',
        tags: ['Search', 'Research', 'AI'],
        rating: 4.6,
        url: 'https://www.perplexity.ai',
        features: ['Source-cited reports', 'Focus filter capabilities', 'Custom profile personality rules'],
        playgroundType: 'chat'
    },
    {
        id: 36,
        name: 'Suno AI',
        category: 'audio',
        icon: '🎵',
        description: 'Create complete songs with vocals and instumentals',
        longDescription: 'A music generator model that accepts text prompt descriptions and generates vocal parts, instrumental loops, and structured songs.',
        tags: ['Music', 'Audio', 'AI'],
        rating: 4.8,
        url: 'https://suno.com',
        features: ['Vocal synthesis generation', 'Multi-genre instrumental output', 'Lyrics writer automated engine'],
        playgroundType: 'music'
    },
    {
        id: 37,
        name: 'HeyGen',
        category: 'video',
        icon: '🎬',
        description: 'AI video editor with digital actors',
        longDescription: 'Create business and marketing videos from script drafts utilizing hyper-realistic talking digital characters with voice synthesis.',
        tags: ['Video', 'Avatars', 'AI'],
        rating: 4.7,
        url: 'https://www.heygen.com',
        features: ['Animated virtual avatar templates', 'Multi-language voice cloning tool', 'Dynamic scene video generator'],
        playgroundType: 'video'
    },
    {
        id: 38,
        name: 'Gamma AI',
        category: 'productivity',
        icon: '📊',
        description: 'Create presentations and docs with AI',
        longDescription: 'A markdown slide presentation planner. Users write descriptions, and Gamma arranges slides with graphics, grids, and charts.',
        tags: ['Productivity', 'Design', 'Slides'],
        rating: 4.8,
        url: 'https://gamma.app',
        features: ['Interactive diagram layouts', 'One-click visual design cards', 'Export presentation files format'],
        playgroundType: 'marketing'
    },
    {
        id: 39,
        name: 'Tome AI',
        category: 'design',
        icon: '📝',
        description: 'AI-powered interactive presentation canvas',
        longDescription: 'A visual canvas designed for structuring story outlines, slides, sales scripts, and documents using a responsive layout system.',
        tags: ['Design', 'Slides', 'AI'],
        rating: 4.6,
        url: 'https://tome.app',
        features: ['Drafting story layouts logic', 'Responsive frame design panels', 'Image prompts generator builder'],
        playgroundType: 'marketing'
    }
];

// DOM Elements
const htmlElement = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');
const searchInput = document.getElementById('searchInput');
const toolsGrid = document.getElementById('toolsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const submitToolBtn = document.getElementById('submitToolBtn');
const submitModal = document.getElementById('submitModal');
const modalClose = document.querySelector('.modal-close');
const submitForm = document.getElementById('submitForm');
const newsletterForm = document.getElementById('newsletterForm');

// New Modal Elements
const detailsModal = document.getElementById('detailsModal');
const detailsCloseBtn = document.getElementById('detailsCloseBtn');
const modalToolIcon = document.getElementById('modalToolIcon');
const modalToolName = document.getElementById('modalToolName');
const modalToolCategory = document.getElementById('modalToolCategory');
const modalToolRating = document.getElementById('modalToolRating');
const modalToolDesc = document.getElementById('modalToolDesc');
const modalToolFeatures = document.getElementById('modalToolFeatures');
const modalToolLink = document.getElementById('modalToolLink');
const modalBookmarkBtn = document.getElementById('modalBookmarkBtn');
const modalPlaygroundBody = document.getElementById('modalPlaygroundBody');
const playgroundStatus = document.getElementById('playgroundStatus');

let currentActiveTool = null;

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '🔔';
    if (type === 'success') icon = '✅';
    else if (type === 'error') icon = '❌';
    else if (type === 'warning') icon = '⚠️';
    else if (type === 'info') icon = 'ℹ️';
    
    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close">&times;</button>
    `;
    
    container.appendChild(toast);
    
    // Trigger slide-in
    setTimeout(() => toast.classList.add('show'), 50);
    
    // Auto-remove
    const timer = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 350);
    }, 4000);
    
    // Close button click
    toast.querySelector('.toast-close').addEventListener('click', () => {
        clearTimeout(timer);
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 350);
    });
}

// ==========================================
// BOOKMARK STORAGE UTILITIES
// ==========================================
function getBookmarkedIds() {
    return JSON.parse(localStorage.getItem('bookmarkedToolIds') || '[]');
}

function toggleBookmark(toolId) {
    let ids = getBookmarkedIds();
    const index = ids.indexOf(toolId);
    let bookmarked = false;
    
    if (index > -1) {
        ids.splice(index, 1);
    } else {
        ids.push(toolId);
        bookmarked = true;
    }
    
    localStorage.setItem('bookmarkedToolIds', JSON.stringify(ids));
    return bookmarked;
}

// ==========================================
// DARK MODE TOGGLE
// ==========================================
function initThemeToggle() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        enableDarkMode();
    }

    themeToggle.addEventListener('click', () => {
        if (htmlElement.classList.contains('dark-mode')) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });
}

function enableDarkMode() {
    htmlElement.classList.add('dark-mode');
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
    localStorage.setItem('darkMode', 'true');
}

function disableDarkMode() {
    htmlElement.classList.remove('dark-mode');
    document.body.classList.remove('dark-mode');
    themeToggle.textContent = '🌙';
    localStorage.setItem('darkMode', 'false');
}

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================
function initMobileMenu() {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ==========================================
// STICKY NAVBAR
// ==========================================
function initStickyNavbar() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

// ==========================================
// RENDER TOOLS
// ==========================================
function renderTools(tools = toolsDatabase) {
    toolsGrid.innerHTML = '';

    if (tools.length === 0) {
        toolsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-secondary);">No tools found matching your criteria.</div>';
        return;
    }

    const bookmarkedIds = getBookmarkedIds();

    tools.forEach((tool, index) => {
        const toolCard = document.createElement('div');
        toolCard.className = 'tool-card';
        toolCard.style.animationDelay = `${index * 0.05}s`;
        
        // Add bookmark indicator badge on card if bookmarked
        const isBookmarked = bookmarkedIds.includes(tool.id);
        const bookmarkIndicatorHTML = isBookmarked ? `<div class="card-bookmark-indicator" title="Bookmarked">❤️</div>` : '';
        
        toolCard.innerHTML = `
            ${bookmarkIndicatorHTML}
            <div class="tool-card-header">
                <div class="tool-icon">${tool.icon}</div>
                <h3 class="tool-name">${tool.name}</h3>
            </div>
            <div class="tool-card-body">
                <p class="tool-description">${tool.description}</p>
                <div class="tool-tags">
                    ${tool.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="tool-footer">
                    <span class="tool-rating">⭐ ${tool.rating}</span>
                    <a href="${tool.url || '#'}" target="_blank" class="tool-link">Visit</a>
                </div>
            </div>
        `;
        
        // Event listener for opening detail modal on card click
        toolCard.addEventListener('click', (e) => {
            // Avoid opening modal if they clicked the visit button directly
            if (e.target.closest('.tool-link')) return;
            openDetailsModal(tool);
        });
        
        toolsGrid.appendChild(toolCard);
    });
}

// ==========================================
// TOOL FILTERING
// ==========================================
function initToolFiltering() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            
            if (filter === 'bookmarks') {
                const bookmarkedIds = getBookmarkedIds();
                const filtered = toolsDatabase.filter(tool => bookmarkedIds.includes(tool.id));
                renderTools(filtered);
            } else {
                const filtered = filter === 'all' 
                    ? toolsDatabase 
                    : toolsDatabase.filter(tool => tool.category === filter);
                renderTools(filtered);
            }
        });
    });
}

// ==========================================
// TOOL SEARCH
// ==========================================
function initSearch() {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = toolsDatabase.filter(tool => 
            tool.name.toLowerCase().includes(query) ||
            tool.description.toLowerCase().includes(query) ||
            tool.tags.some(tag => tag.toLowerCase().includes(query))
        );
        renderTools(filtered);
    });
}

// ==========================================
// ANIMATED COUNTERS
// ==========================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };

                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.category-card, .latest-card, .testimonial-card, .trending-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    reveals.forEach(reveal => {
        reveal.style.opacity = '0';
        reveal.style.transform = 'translateY(30px)';
        observer.observe(reveal);
    });
}

// ==========================================
// DETAILS MODAL & PLAYGROUND LOGIC
// ==========================================
function initDetailsModal() {
    detailsCloseBtn.addEventListener('click', () => {
        detailsModal.classList.remove('active');
    });

    detailsModal.addEventListener('click', (e) => {
        if (e.target === detailsModal) {
            detailsModal.classList.remove('active');
        }
    });

    // Bookmark Toggle Click Handler
    modalBookmarkBtn.addEventListener('click', () => {
        if (!currentActiveTool) return;
        
        const isBookmarked = toggleBookmark(currentActiveTool.id);
        
        if (isBookmarked) {
            modalBookmarkBtn.classList.add('active');
            modalBookmarkBtn.querySelector('.bookmark-icon').textContent = '❤️';
            showToast(`Added "${currentActiveTool.name}" to Bookmarks!`, 'success');
        } else {
            modalBookmarkBtn.classList.remove('active');
            modalBookmarkBtn.querySelector('.bookmark-icon').textContent = '🤍';
            showToast(`Removed "${currentActiveTool.name}" from Bookmarks.`, 'info');
        }
        
        // Re-render tool grid to update card badge status
        const activeFilterBtn = document.querySelector('.filter-btn.active');
        if (activeFilterBtn) {
            activeFilterBtn.click();
        } else {
            renderTools();
        }
    });
}

function openDetailsModal(tool) {
    currentActiveTool = tool;
    
    modalToolIcon.textContent = tool.icon || '⚡';
    modalToolName.textContent = tool.name;
    modalToolCategory.textContent = tool.category;
    modalToolRating.textContent = `⭐ ${tool.rating || '4.5'}`;
    modalToolDesc.textContent = tool.longDescription || tool.description;
    
    // Load features checklist
    modalToolFeatures.innerHTML = '';
    const features = tool.features || ['High-quality AI assistant', 'Boosts business productivity', 'Integrates with modern workflows'];
    features.forEach(f => {
        const li = document.createElement('li');
        li.textContent = f;
        modalToolFeatures.appendChild(li);
    });
    
    // Load official site URL
    modalToolLink.href = tool.url || '#';
    
    // Set bookmark button state
    const bookmarked = getBookmarkedIds().includes(tool.id);
    if (bookmarked) {
        modalBookmarkBtn.classList.add('active');
        modalBookmarkBtn.querySelector('.bookmark-icon').textContent = '❤️';
    } else {
        modalBookmarkBtn.classList.remove('active');
        modalBookmarkBtn.querySelector('.bookmark-icon').textContent = '🤍';
    }
    
    // Initialize the specific playground interface
    loadPlayground(tool);
    
    detailsModal.classList.add('active');
}

function loadPlayground(tool) {
    const type = tool.playgroundType || 'chat';
    modalPlaygroundBody.innerHTML = '';
    playgroundStatus.textContent = 'Ready';
    playgroundStatus.className = 'playground-status';
    
    switch (type) {
        case 'chat':
            initChatPlayground(tool);
            break;
        case 'image':
            initImagePlayground(tool);
            break;
        case 'voice':
            initVoicePlayground(tool);
            break;
        case 'bg-remover':
            initBgRemoverPlayground(tool);
            break;
        case 'music':
            initMusicPlayground(tool);
            break;
        case 'code':
            initCodePlayground(tool);
            break;
        case 'seo':
            initSeoPlayground(tool);
            break;
        case 'marketing':
            initMarketingPlayground(tool);
            break;
        case 'video':
            initVideoPlayground(tool);
            break;
        default:
            initChatPlayground(tool);
    }
}

// ------------------------------------------
// 1. Chat Simulator
// ------------------------------------------
function initChatPlayground(tool) {
    modalPlaygroundBody.innerHTML = `
        <div class="chat-container">
            <div class="chat-messages" id="chatMessages">
                <div class="chat-message bot">Hello! I am the simulation chatbot for <strong>${tool.name}</strong>. Send a message to test how I answer queries!</div>
            </div>
            <div class="chat-input-area">
                <input type="text" class="chat-input" id="chatInput" placeholder="Write something to ${tool.name}...">
                <button class="chat-send-btn" id="chatSendBtn">⚡</button>
            </div>
        </div>
    `;
    
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    
    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;
        
        // Add User Bubble
        const userMsg = document.createElement('div');
        userMsg.className = 'chat-message user';
        userMsg.textContent = text;
        chatMessages.appendChild(userMsg);
        
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Set state to typing
        playgroundStatus.textContent = 'Typing...';
        playgroundStatus.classList.add('busy');
        
        const typing = document.createElement('div');
        typing.className = 'typing-indicator';
        typing.id = 'typingIndicator';
        typing.innerHTML = '<span></span><span></span><span></span>';
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Simulate response
        setTimeout(() => {
            typing.remove();
            playgroundStatus.textContent = 'Ready';
            playgroundStatus.classList.remove('busy');
            
            const botMsg = document.createElement('div');
            botMsg.className = 'chat-message bot';
            botMsg.innerHTML = getChatResponse(tool.name, text);
            chatMessages.appendChild(botMsg);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1200);
    }
    
    chatSendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

function getChatResponse(toolName, userText) {
    const text = userText.toLowerCase();
    
    if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
        return `Hello! As a simulated assistant for <strong>${toolName}</strong>, I'm ready to write, review, or debug content. How can I guide you today?`;
    }
    if (text.includes('code') || text.includes('program') || text.includes('function') || text.includes('javascript')) {
        return `Certainly! Here is a JavaScript example to fetch JSON data:<br><pre style="background:#1e1e1e;color:#a9b7c6;padding:8px;border-radius:4px;font-family:monospace;font-size:0.8rem;margin-top:5px;overflow-x:auto;">fetch('/api/data')\n  .then(res => res.json())\n  .then(data => console.log(data));</pre>`;
    }
    if (text.includes('help') || text.includes('features')) {
        return `I represent <strong>${toolName}</strong> in this playground. I specialize in copywriting layouts, translation, outlining newsletters, and text expansion. Send me any creative prompt!`;
    }
    if (text.includes('write') || text.includes('poem') || text.includes('haiku')) {
        return `Here is an AI-inspired haiku for you:<br><br><em>Pulses in the wire,<br>Thoughts take flight on wings of light,<br>Answers at your hand.</em>`;
    }
    return `Interesting prompt! As a representative model of <strong>${toolName}</strong>, I've processed your query: "${userText}". This playground shows my response layout format. Try asking me to write some code or a haiku!`;
}

// ------------------------------------------
// 2. Image Generator Simulator
// ------------------------------------------
function initImagePlayground(tool) {
    modalPlaygroundBody.innerHTML = `
        <div class="image-gen-container">
            <div class="image-gen-viewport" id="imageViewport">
                <div class="image-gen-placeholder" id="imagePlaceholder">
                    <span>🖼️</span>
                    <p>Enter a graphic prompt and hit Paint to generate imagery with <strong>${tool.name}</strong></p>
                </div>
                <img class="image-gen-img" id="imageGenResult" alt="Generated AI artwork">
                <div class="image-gen-loader" id="imageLoader">
                    <div class="spinner"></div>
                    <div id="imageLoaderStatus">Refining guidelines...</div>
                </div>
            </div>
            <div class="image-gen-input-area">
                <input type="text" class="chat-input" id="imagePrompt" placeholder="A futuristic cyberpunk city skyline, watercolor painting...">
                <button class="btn btn-primary" id="imageGenBtn" style="padding:0 1.5rem; border-radius:50px;">Paint</button>
            </div>
        </div>
    `;
    
    const promptInput = document.getElementById('imagePrompt');
    const genBtn = document.getElementById('imageGenBtn');
    const placeholder = document.getElementById('imagePlaceholder');
    const imgResult = document.getElementById('imageGenResult');
    const loader = document.getElementById('imageLoader');
    const loaderStatus = document.getElementById('imageLoaderStatus');
    
    genBtn.addEventListener('click', () => {
        const prompt = promptInput.value.trim();
        if (!prompt) return;
        
        loader.style.display = 'flex';
        placeholder.style.display = 'none';
        imgResult.style.display = 'none';
        playgroundStatus.textContent = 'Generating...';
        playgroundStatus.classList.add('busy');
        
        const steps = ['Parsing prompt vectors...', 'Structuring shapes & silhouettes...', 'Shading shadows & values...', 'Color grading details...', 'Upscaling resolution...'];
        let stepIdx = 0;
        
        const interval = setInterval(() => {
            if (stepIdx < steps.length) {
                loaderStatus.textContent = steps[stepIdx];
                stepIdx++;
            }
        }, 500);
        
        setTimeout(() => {
            clearInterval(interval);
            
            // Fetch a random picture from picsum to simulate generation
            imgResult.src = `https://picsum.photos/400/400?random=${Math.floor(Math.random() * 1000)}`;
            
            imgResult.onload = () => {
                loader.style.display = 'none';
                imgResult.style.display = 'block';
                setTimeout(() => imgResult.style.opacity = '1', 50);
                
                playgroundStatus.textContent = 'Ready';
                playgroundStatus.classList.remove('busy');
                showToast('Art generation completed!', 'success');
            };
        }, 2800);
    });
}

// ------------------------------------------
// 3. Voice Generator Simulator
// ------------------------------------------
let visualizerAnimId = null; // Track globally to stop on change

function initVoicePlayground(tool) {
    // Make sure we stop any active loops
    if (visualizerAnimId) {
        cancelAnimationFrame(visualizerAnimId);
    }
    
    modalPlaygroundBody.innerHTML = `
        <div class="voice-container">
            <textarea class="voice-textarea" id="voiceText" placeholder="Write or paste a script block here to hear it read out by the Speech synthesiser..."></textarea>
            <div class="voice-visualizer-container">
                <canvas class="voice-visualizer-canvas" id="voiceCanvas"></canvas>
            </div>
            <div class="voice-controls">
                <select class="voice-select" id="voiceSelect">
                    <option value="">Default System Voice</option>
                </select>
                <button class="btn btn-primary" id="voiceBtn" style="border-radius:50px; white-space:nowrap;">Synthesize Voice</button>
            </div>
        </div>
    `;
    
    const textarea = document.getElementById('voiceText');
    const voiceSelect = document.getElementById('voiceSelect');
    const voiceBtn = document.getElementById('voiceBtn');
    const canvas = document.getElementById('voiceCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth || 350;
    canvas.height = canvas.offsetHeight || 60;
    
    let voices = [];
    function loadVoiceOptions() {
        if (typeof speechSynthesis === 'undefined') return;
        voices = speechSynthesis.getVoices();
        voiceSelect.innerHTML = '';
        
        voices.forEach((v, index) => {
            const opt = document.createElement('option');
            opt.value = index;
            opt.textContent = `${v.name} (${v.lang})`;
            voiceSelect.appendChild(opt);
        });
    }
    
    loadVoiceOptions();
    if (typeof speechSynthesis !== 'undefined' && speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoiceOptions;
    }
    
    let activeSpeak = false;
    
    function drawWave() {
        ctx.fillStyle = '#0a0e27';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const barWidth = 3;
        const gap = 3;
        const barCount = Math.floor(canvas.width / (barWidth + gap));
        
        ctx.fillStyle = 'rgba(102, 126, 234, 0.9)';
        
        for (let i = 0; i < barCount; i++) {
            let height = 3;
            if (activeSpeak) {
                height = Math.random() * (canvas.height - 10) + 3;
            }
            const x = i * (barWidth + gap);
            const y = (canvas.height - height) / 2;
            
            ctx.fillRect(x, y, barWidth, height);
        }
        
        visualizerAnimId = requestAnimationFrame(drawWave);
    }
    
    drawWave();
    
    voiceBtn.addEventListener('click', () => {
        const text = textarea.value.trim();
        if (!text) {
            showToast('Please type some text to speak.', 'warning');
            return;
        }
        
        if (typeof speechSynthesis === 'undefined') {
            showToast('Speech synthesis not supported in this browser.', 'error');
            return;
        }
        
        speechSynthesis.cancel();
        const speech = new SpeechSynthesisUtterance(text);
        
        const selectedIdx = voiceSelect.value;
        if (selectedIdx !== '' && voices[selectedIdx]) {
            speech.voice = voices[selectedIdx];
        }
        
        speech.onstart = () => {
            activeSpeak = true;
            playgroundStatus.textContent = 'Speaking...';
            playgroundStatus.classList.add('busy');
        };
        
        speech.onend = () => {
            activeSpeak = false;
            playgroundStatus.textContent = 'Ready';
            playgroundStatus.classList.remove('busy');
        };
        
        speech.onerror = () => {
            activeSpeak = false;
            playgroundStatus.textContent = 'Ready';
            playgroundStatus.classList.remove('busy');
        };
        
        speechSynthesis.speak(speech);
    });
}

// ------------------------------------------
// 4. Background Remover Simulator (Split slide comparison)
// ------------------------------------------
function initBgRemoverPlayground(tool) {
    modalPlaygroundBody.innerHTML = `
        <div class="bg-remover-container">
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:5px;">Drag the split slider to compare original vs background cutout</p>
            <div class="bg-slider-viewport" id="bgViewport">
                <!-- Bottom cutout layer -->
                <div class="bg-image-cutout">
                    <div style="background-image: url('https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400&auto=format&fit=crop'); 
                                width:100%; height:100%; background-size:cover; background-position:center;
                                clip-path: ellipse(30% 40% at 50% 55%);"></div>
                </div>
                <!-- Top original layer (clipped width) -->
                <div class="bg-image-original" id="originalOverlay" style="background-image: url('https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400&auto=format&fit=crop'); width: 50%; overflow:hidden; border-right:2px solid white;"></div>
                
                <!-- Divider drag handle -->
                <div class="bg-slider-button" id="bgSliderBtn" style="left: 50%;">↔</div>
            </div>
            <div class="bg-remover-controls">
                <button class="btn btn-secondary" id="bgSimUpload" style="border-radius:50px; font-size:0.85rem; padding:0.5rem 1.5rem;">Upload Custom Image</button>
            </div>
        </div>
    `;
    
    const viewport = document.getElementById('bgViewport');
    const originalOverlay = document.getElementById('originalOverlay');
    const sliderBtn = document.getElementById('bgSliderBtn');
    const bgSimUpload = document.getElementById('bgSimUpload');
    
    let isDragging = false;
    
    function moveSlider(clientX) {
        const rect = viewport.getBoundingClientRect();
        let x = clientX - rect.left;
        
        if (x < 0) x = 0;
        if (x > rect.width) x = rect.width;
        
        const percentage = (x / rect.width) * 100;
        originalOverlay.style.width = `${percentage}%`;
        sliderBtn.style.left = `${percentage}%`;
    }
    
    viewport.addEventListener('mousedown', (e) => {
        isDragging = true;
        moveSlider(e.clientX);
    });
    
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        moveSlider(e.clientX);
    });
    
    window.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    // Mobile Touch
    viewport.addEventListener('touchstart', (e) => {
        isDragging = true;
        if (e.touches[0]) moveSlider(e.touches[0].clientX);
    });
    
    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        if (e.touches[0]) moveSlider(e.touches[0].clientX);
    });
    
    window.addEventListener('touchend', () => {
        isDragging = false;
    });
    
    bgSimUpload.addEventListener('click', () => {
        showToast('Processing photo cutout...', 'info');
        playgroundStatus.textContent = 'Removing BG...';
        playgroundStatus.classList.add('busy');
        
        setTimeout(() => {
            const catUrl = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop';
            originalOverlay.style.backgroundImage = `url('${catUrl}')`;
            
            const cutoutInner = viewport.querySelector('.bg-image-cutout div');
            cutoutInner.style.backgroundImage = `url('${catUrl}')`;
            cutoutInner.style.clipPath = 'ellipse(30% 35% at 50% 50%)'; 
            
            playgroundStatus.textContent = 'Ready';
            playgroundStatus.classList.remove('busy');
            showToast('Background removed successfully!', 'success');
        }, 1800);
    });
}

// ------------------------------------------
// 5. Sound/Music Generator (Procedural Synthesizer)
// ------------------------------------------
function initMusicPlayground(tool) {
    modalPlaygroundBody.innerHTML = `
        <div class="music-container">
            <p style="font-size:0.8rem;color:var(--text-secondary);text-align:center;margin-bottom:-15px;">Create procedural ambient tracks directly in this workspace!</p>
            <div class="music-equalizer" id="equalizer">
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
                <div class="music-eq-bar"></div>
            </div>
            <div class="music-controls">
                <input type="text" class="chat-input music-prompt-input" id="musicPrompt" placeholder="e.g. Cyberpunk industrial synth, lo-fi study chords...">
                <div class="music-buttons">
                    <button class="btn btn-primary" id="musicPlayBtn" style="border-radius:50px; padding: 0.6rem 2rem;">Create Song</button>
                    <button class="btn btn-secondary" id="musicStopBtn" style="border-radius:50px; display:none; padding: 0.6rem 2rem;">Stop Track</button>
                </div>
            </div>
        </div>
    `;
    
    const playBtn = document.getElementById('musicPlayBtn');
    const stopBtn = document.getElementById('musicStopBtn');
    const promptInput = document.getElementById('musicPrompt');
    const eqBars = document.querySelectorAll('.music-eq-bar');
    
    let audioCtx = null;
    let synthLoop = null;
    let playing = false;
    
    function stopSong() {
        playing = false;
        clearInterval(synthLoop);
        
        if (audioCtx) {
            audioCtx.close();
            audioCtx = null;
        }
        
        eqBars.forEach(bar => {
            bar.classList.remove('active');
            bar.style.height = '15%';
        });
        
        playBtn.style.display = 'inline-block';
        stopBtn.style.display = 'none';
        playgroundStatus.textContent = 'Ready';
        playgroundStatus.classList.remove('busy');
    }
    
    function playSong() {
        const prompt = promptInput.value.trim();
        if (!prompt) {
            showToast('Please type a sound description prompt.', 'warning');
            return;
        }
        
        playgroundStatus.textContent = 'Synthesizing...';
        playgroundStatus.classList.add('busy');
        
        setTimeout(() => {
            playing = true;
            playBtn.style.display = 'none';
            stopBtn.style.display = 'inline-block';
            playgroundStatus.textContent = 'Playing WebAudio synth...';
            playgroundStatus.classList.remove('busy');
            
            eqBars.forEach(bar => bar.classList.add('active'));
            
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContext();
            
            let noteIdx = 0;
            const scales = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // C major pentatonic
            
            synthLoop = setInterval(() => {
                if (!playing) return;
                
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                
                const queryText = prompt.toLowerCase();
                if (queryText.includes('saw') || queryText.includes('cyberpunk') || queryText.includes('high')) {
                    osc.type = 'sawtooth';
                } else if (queryText.includes('sine') || queryText.includes('chill') || queryText.includes('lo-fi')) {
                    osc.type = 'sine';
                } else {
                    osc.type = 'triangle';
                }
                
                // Play random notes from pentatonic scale
                const note = scales[Math.floor(Math.random() * scales.length)];
                osc.frequency.setValueAtTime(note, audioCtx.currentTime);
                
                gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
                
                osc.start();
                osc.stop(audioCtx.currentTime + 0.5);
                
                // Adjust EQ heights
                eqBars.forEach((bar, idx) => {
                    if (idx % 2 === noteIdx % 2) {
                        bar.style.height = `${Math.floor(Math.random() * 80) + 20}%`;
                    }
                });
                
                noteIdx++;
            }, 250);
            
            showToast('Procedural track created successfully!', 'success');
        }, 1200);
    }
    
    playBtn.addEventListener('click', playSong);
    stopBtn.addEventListener('click', stopSong);
    
    // Bind modal close event to stop audio synth
    detailsCloseBtn.addEventListener('click', stopSong);
}

// ------------------------------------------
// 6. Code Editor Simulator
// ------------------------------------------
function initCodePlayground(tool) {
    modalPlaygroundBody.innerHTML = `
        <div class="code-container">
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:-5px;">Write a comment block <code>// write a function</code> and press <strong>Tab</strong> to autocomplete!</p>
            <div class="code-editor-viewport" id="codeEditor">
                <div class="code-line"><span class="code-line-num">1</span><span class="code-line-content" contenteditable="true" id="editorLine">// write a function to calculate factorial</span></div>
                <div class="code-line" id="ghostLine" style="display:none;"><span class="code-line-num">2</span><span class="code-line-content code-suggest-ghost" id="ghostContent"></span></div>
            </div>
            <div class="code-editor-tip">
                <span>Press <strong>Tab</strong> to accept suggestion</span>
                <button class="btn btn-secondary" id="codeResetBtn" style="padding:0.3rem 1rem; border-radius:50px; font-size:0.75rem;">Reset Editor</button>
            </div>
        </div>
    `;
    
    const editorLine = document.getElementById('editorLine');
    const ghostLine = document.getElementById('ghostLine');
    const ghostContent = document.getElementById('ghostContent');
    const resetBtn = document.getElementById('codeResetBtn');
    
    const codeSuggestion = `function factorial(n) {\n    if (n === 0 || n === 1) return 1;\n    return n * factorial(n - 1);\n}`;
    let isSuggested = false;
    
    editorLine.focus();
    
    function evaluateInput() {
        const text = editorLine.textContent.trim().toLowerCase();
        if (text.includes('// write a function') && !isSuggested) {
            isSuggested = true;
            ghostLine.style.display = 'flex';
            ghostContent.textContent = codeSuggestion;
            playgroundStatus.textContent = 'Autocomplete active';
        }
    }
    
    editorLine.addEventListener('input', evaluateInput);
    
    editorLine.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && isSuggested) {
            e.preventDefault();
            // Inject complete code block
            editorLine.innerHTML = editorLine.textContent + '<br><span style="color:#e5c07b;">' + codeSuggestion.replace(/\n/g, '<br>').replace(/ /g, '&nbsp;') + '</span>';
            ghostLine.style.display = 'none';
            isSuggested = false;
            playgroundStatus.textContent = 'Ready';
            showToast('Code block accepted!', 'success');
        }
    });
    
    resetBtn.addEventListener('click', () => {
        editorLine.innerHTML = '// write a function to calculate factorial';
        ghostLine.style.display = 'none';
        isSuggested = false;
        playgroundStatus.textContent = 'Ready';
        editorLine.focus();
    });
}

// ------------------------------------------
// 7. SEO Auditor Simulator
// ------------------------------------------
function initSeoPlayground(tool) {
    modalPlaygroundBody.innerHTML = `
        <div class="seo-container">
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:-5px;">Analyze meta tags, page response latency, and SSL structure.</p>
            <div class="seo-input-row">
                <input type="url" class="chat-input" id="seoUrl" placeholder="https://mywebsite.com">
                <button class="btn btn-primary" id="seoBtn" style="border-radius:50px; padding:0.6rem 1.5rem; white-space:nowrap;">Scan Site</button>
            </div>
            <div class="seo-dashboard" id="seoDashboard">
                <div class="seo-gauge-wrapper">
                    <div class="seo-gauge" id="seoGauge">
                        <span class="seo-gauge-value" id="seoScoreVal">0%</span>
                    </div>
                </div>
                <div class="seo-metrics">
                    <div class="seo-metric-row"><span>Load Latency</span><span class="seo-metric-val" id="seoSpeed">0.0s</span></div>
                    <div class="seo-metric-row"><span>Ranked Keywords</span><span class="seo-metric-val" id="seoKeywords">0</span></div>
                    <div class="seo-metric-row"><span>Core Vitals</span><span class="seo-metric-val" id="seoHealth">Unscanned</span></div>
                    <div class="seo-metric-row"><span>Security SSL</span><span class="seo-metric-val" id="seoSsl">No Scan</span></div>
                </div>
            </div>
        </div>
    `;
    
    const urlInput = document.getElementById('seoUrl');
    const scanBtn = document.getElementById('seoBtn');
    const dashboard = document.getElementById('seoDashboard');
    const gauge = document.getElementById('seoGauge');
    const scoreVal = document.getElementById('seoScoreVal');
    const speed = document.getElementById('seoSpeed');
    const keywords = document.getElementById('seoKeywords');
    const health = document.getElementById('seoHealth');
    const ssl = document.getElementById('seoSsl');
    
    scanBtn.addEventListener('click', () => {
        const url = urlInput.value.trim();
        if (!url) {
            showToast('Please enter a website URL.', 'warning');
            return;
        }
        
        playgroundStatus.textContent = 'Scanning domain...';
        playgroundStatus.classList.add('busy');
        dashboard.style.display = 'none';
        
        setTimeout(() => {
            dashboard.style.display = 'grid';
            playgroundStatus.textContent = 'Ready';
            playgroundStatus.classList.remove('busy');
            
            const randomScore = Math.floor(Math.random() * 15) + 84; 
            const randomLatency = (Math.random() * 0.7 + 0.2).toFixed(2); 
            const randomKeywordsCount = Math.floor(Math.random() * 300) + 150;
            const httpsChecked = url.startsWith('https://');
            
            gauge.style.background = `conic-gradient(var(--success-color) ${randomScore}%, var(--bg-tertiary) ${randomScore}%)`;
            scoreVal.textContent = `${randomScore}%`;
            
            speed.textContent = `${randomLatency}s`;
            keywords.textContent = `${randomKeywordsCount} keywords`;
            health.textContent = randomScore > 92 ? 'Excellent' : 'Healthy';
            ssl.textContent = httpsChecked ? 'SSL Active' : 'Insecure Connection';
            ssl.style.color = httpsChecked ? 'var(--success-color)' : '#ef4444';
            
            showToast('SEO Scan completed!', 'success');
        }, 1500);
    });
}

// ------------------------------------------
// 8. Marketing CRM Dashboard
// ------------------------------------------
function initMarketingPlayground(tool) {
    modalPlaygroundBody.innerHTML = `
        <div class="marketing-container">
            <div class="marketing-grid">
                <div class="marketing-card">
                    <h4>Active Visits</h4>
                    <span class="marketing-card-val" id="impressionsVal">0k</span>
                </div>
                <div class="marketing-card">
                    <h4>Direct Conversions</h4>
                    <span class="marketing-card-val" id="conversionVal">0.0%</span>
                </div>
            </div>
            <div class="marketing-chart-wrapper">
                <canvas class="marketing-canvas" id="marketingCanvas"></canvas>
            </div>
        </div>
    `;
    
    const impressionsVal = document.getElementById('impressionsVal');
    const conversionVal = document.getElementById('conversionVal');
    const canvas = document.getElementById('marketingCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth || 350;
    canvas.height = canvas.offsetHeight || 120;
    
    playgroundStatus.textContent = 'Syncing dashboard...';
    playgroundStatus.classList.add('busy');
    
    setTimeout(() => {
        playgroundStatus.textContent = 'Ready';
        playgroundStatus.classList.remove('busy');
        
        impressionsVal.textContent = `${Math.floor(Math.random() * 40) + 130}K`;
        conversionVal.textContent = `${(Math.random() * 1.5 + 2.2).toFixed(1)}%`;
        
        // Render Canvas Analytics Chart
        ctx.clearRect(0,0, canvas.width, canvas.height);
        
        // draw grid lines
        ctx.strokeStyle = 'rgba(128,128,128,0.1)';
        ctx.lineWidth = 1;
        for (let i = 20; i < canvas.height; i += 30) {
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
            ctx.stroke();
        }
        
        // draw line chart
        ctx.strokeStyle = 'var(--primary-color)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        const coords = [
            { x: 10, y: 100 },
            { x: 75, y: 70 },
            { x: 140, y: 90 },
            { x: 205, y: 40 },
            { x: 270, y: 55 },
            { x: 335, y: 15 }
        ];
        
        ctx.moveTo(coords[0].x, coords[0].y);
        for (let i = 1; i < coords.length; i++) {
            ctx.lineTo(coords[i].x, coords[i].y);
        }
        ctx.stroke();
        
        // draw line fill
        ctx.fillStyle = 'rgba(102, 126, 234, 0.08)';
        ctx.lineTo(coords[coords.length-1].x, canvas.height);
        ctx.lineTo(coords[0].x, canvas.height);
        ctx.closePath();
        ctx.fill();
        
        // draw dots
        ctx.fillStyle = 'var(--primary-color)';
        coords.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4, 0, Math.PI*2);
            ctx.fill();
        });
        
    }, 1100);
}

// ------------------------------------------
// 9. Video Generator Simulator (Canvas particles timeline)
// ------------------------------------------
let videoAnimId = null; // Track globally to stop on change

function initVideoPlayground(tool) {
    if (videoAnimId) {
        cancelAnimationFrame(videoAnimId);
    }
    
    modalPlaygroundBody.innerHTML = `
        <div class="video-container">
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:-5px;">Compile video timelines from prompt instructions.</p>
            <div class="video-viewport" id="videoViewport">
                <canvas class="video-canvas-anim" id="videoCanvas"></canvas>
                <div class="video-overlay-play" id="videoPlayOverlay">▶</div>
            </div>
            <div class="video-controls-row">
                <input type="text" class="chat-input" id="videoPrompt" placeholder="Describe video action, cinematic pans...">
                <button class="btn btn-primary" id="videoGenBtn" style="border-radius:50px; padding:0 1.5rem; white-space:nowrap;">Render Clip</button>
            </div>
        </div>
    `;
    
    const playOverlay = document.getElementById('videoPlayOverlay');
    const renderBtn = document.getElementById('videoGenBtn');
    const promptInput = document.getElementById('videoPrompt');
    const canvas = document.getElementById('videoCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth || 350;
    canvas.height = canvas.offsetHeight || 200;
    
    ctx.fillStyle = '#050505';
    ctx.fillRect(0,0, canvas.width, canvas.height);
    
    let frameNum = 0;
    let playingClip = false;
    
    function drawVideoClip() {
        if (!playingClip) return;
        
        ctx.fillStyle = 'rgba(5, 5, 20, 0.15)';
        ctx.fillRect(0,0, canvas.width, canvas.height);
        
        // Draw orbital glowing dots to simulate generative video playback
        ctx.fillStyle = 'rgba(102, 126, 234, 0.8)';
        for (let i = 0; i < 35; i++) {
            const angle = (frameNum * 0.025) + (i * 0.4);
            const radius = (frameNum * 0.6 + i * 4) % (canvas.width / 2);
            const x = canvas.width / 2 + Math.cos(angle) * radius;
            const y = canvas.height / 2 + Math.sin(angle) * radius;
            
            const size = Math.max(0.6, radius * 0.012);
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI*2);
            ctx.fill();
        }
        
        frameNum++;
        videoAnimId = requestAnimationFrame(drawVideoClip);
    }
    
    renderBtn.addEventListener('click', () => {
        const text = promptInput.value.trim();
        if (!text) {
            showToast('Please type a video description.', 'warning');
            return;
        }
        
        cancelAnimationFrame(videoAnimId);
        playingClip = false;
        playOverlay.style.display = 'none';
        playgroundStatus.textContent = 'Compiling frames...';
        playgroundStatus.classList.add('busy');
        
        // Draw rendering progress
        let progress = 0;
        const loaderLoop = setInterval(() => {
            ctx.fillStyle = '#050505';
            ctx.fillRect(0,0, canvas.width, canvas.height);
            
            ctx.strokeStyle = 'var(--primary-color)';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(canvas.width/2, canvas.height/2, 25, 0, (progress * 0.08) % (Math.PI*2));
            ctx.stroke();
            
            ctx.fillStyle = '#fff';
            ctx.font = '12px Courier New';
            ctx.textAlign = 'center';
            ctx.fillText(`Rendering: ${Math.min(100, Math.floor(progress*4))}%`, canvas.width/2, canvas.height/2 + 5);
            
            progress++;
        }, 80);
        
        setTimeout(() => {
            clearInterval(loaderLoop);
            playgroundStatus.textContent = 'Playing timeline...';
            playgroundStatus.classList.remove('busy');
            
            playingClip = true;
            frameNum = 0;
            drawVideoClip();
            showToast('Video clip rendered!', 'success');
        }, 2200);
    });
    
    playOverlay.addEventListener('click', () => {
        playOverlay.style.display = 'none';
        playingClip = true;
        frameNum = 0;
        drawVideoClip();
    });
    
    detailsCloseBtn.addEventListener('click', () => {
        playingClip = false;
        cancelAnimationFrame(videoAnimId);
    });
}

// ==========================================
// FORM FUNCTIONALITIES & VALIDATIONS
// ==========================================
function initForms() {
    // 1. Submit AI Tool Form
    submitForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = submitForm.querySelector('input[placeholder="Tool Name"]');
        const urlInput = submitForm.querySelector('input[placeholder="Tool URL"]');
        const emailInput = submitForm.querySelector('input[placeholder="Your Email"]');
        const descInput = submitForm.querySelector('textarea');
        const catSelect = submitForm.querySelector('select');
        
        const name = nameInput.value.trim();
        const url = urlInput.value.trim();
        const email = emailInput.value.trim();
        const desc = descInput.value.trim();
        const category = catSelect.value;
        
        if (!name || !url || !email || !desc || !category) {
            showToast('Please fill in all tool fields.', 'warning');
            return;
        }
        
        // Calculate new sequential ID
        const maxId = toolsDatabase.reduce((max, tool) => tool.id > max ? tool.id : max, 0);
        const newId = maxId + 1;
        
        // Determine simulator playground mapping
        let playType = 'chat';
        if (category === 'seo') playType = 'seo';
        else if (category === 'image') playType = 'image';
        else if (category === 'video') playType = 'video';
        else if (category === 'audio') playType = 'voice';
        else if (category === 'developer') playType = 'code';
        else if (category === 'marketing' || category === 'productivity') playType = 'marketing';
        
        const newTool = {
            id: newId,
            name: name,
            category: category,
            icon: '⚡',
            description: desc,
            longDescription: desc,
            tags: [category.charAt(0).toUpperCase() + category.slice(1), 'Community'],
            rating: 5.0,
            url: url,
            features: ['Newly submitted utility', 'Verified by user community', 'Fast browser playground access'],
            playgroundType: playType
        };
        
        // Insert into database in memory
        toolsDatabase.push(newTool);
        
        // Re-render and trigger success toast
        renderTools();
        showToast(`Successfully added "${name}" to the Hub list!`, 'success');
        
        submitForm.reset();
        submitModal.classList.remove('active');
    });

    // 2. Newsletter Signup Form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email) {
            showToast(`Thank you for subscribing! Newsletter sent to ${email}`, 'success');
            newsletterForm.reset();
        }
    });
}

// ==========================================
// CATEGORIES CARDS ACTION WIRING
// ==========================================
function initCategoriesCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            
            // Highlight the corresponding grid filter button
            const filterBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
            if (filterBtn) {
                filterBtn.click();
            } else {
                // If filter button doesn't exist, filter manually
                filterBtns.forEach(b => b.classList.remove('active'));
                const filtered = toolsDatabase.filter(tool => tool.category === category);
                renderTools(filtered);
            }
            
            // Smoothly scroll down to tools grid section
            document.getElementById('featured').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            showToast(`Filtered tools by category: ${category}`, 'info');
        });
    });
}

// ==========================================
// TRENDING & LATEST CARDS CLICK HANDLERS
// ==========================================
function initPromoCards() {
    // 1. Trending slider cards
    document.querySelectorAll('.trending-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const toolName = card.dataset.toolName || card.querySelector('h3').textContent;
            const tool = toolsDatabase.find(t => t.name === toolName);
            if (tool) {
                openDetailsModal(tool);
            } else {
                showToast(`Unable to find details for "${toolName}".`, 'error');
            }
        });
    });

    // 2. Latest cards
    document.querySelectorAll('.latest-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const toolName = card.dataset.toolName || card.querySelector('h3').textContent;
            const tool = toolsDatabase.find(t => t.name === toolName);
            if (tool) {
                openDetailsModal(tool);
            } else {
                showToast(`Unable to find details for "${toolName}".`, 'error');
            }
        });
    });
}

// ==========================================
// MODAL FUNCTIONALITY (Original Submission Modal)
// ==========================================
function initOriginalModal() {
    submitToolBtn.addEventListener('click', () => {
        submitModal.classList.add('active');
    });

    modalClose.addEventListener('click', () => {
        submitModal.classList.remove('active');
    });

    submitModal.addEventListener('click', (e) => {
        if (e.target === submitModal) {
            submitModal.classList.remove('active');
        }
    });
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ==========================================
// RIPPLE EFFECT ON BUTTONS
// ==========================================
function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn, .tool-link, .filter-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.querySelectorAll('.ripple').forEach(r => r.remove());
            this.appendChild(ripple);
        });
    });
}

// Add ripple effect styles dynamically
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn, .tool-link, .filter-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ==========================================
// INIT ALL
// ==========================================
function init() {
    // Initial render of database
    renderTools();
    
    // Initialize standard features
    initThemeToggle();
    initMobileMenu();
    initStickyNavbar();
    initToolFiltering();
    initSearch();
    initCounters();
    initScrollReveal();
    initOriginalModal();
    initSmoothScroll();
    initRippleEffect();
    
    // Initialize newly added interactive features
    initDetailsModal();
    initForms();
    initCategoriesCards();
    initPromoCards();

    // Add fade-in animations on load
    const elementsToAnimate = document.querySelectorAll('.hero-content, .category-card');
    elementsToAnimate.forEach((el, index) => {
        el.style.animation = `fadeInUp 0.6s ease-out ${index * 0.08}s both`;
    });
}

// Start when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Keyboard shortcuts for search focus (Cmd/Ctrl + /) and ESC close
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        searchInput.focus();
    }

    if (e.key === 'Escape') {
        submitModal.classList.remove('active');
        detailsModal.classList.remove('active');
    }
});

// Easter Egg
console.log('%c🚀 Welcome to ToolHub AI!', 'font-size: 24px; color: #667eea; font-weight: bold;');
console.log('%cDiscover the best AI tools in one place', 'font-size: 14px; color: #764ba2;');
