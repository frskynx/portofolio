export type ProjectStatus = 'Online' | 'Offline' | 'Internal';

export interface GalleryImage {
  title: string;
  description?: string;
  src?: string;
}

export interface Project {
  slug: string;
  title: string;
  client?: string;
  url?: string;
  period?: string;
  status: ProjectStatus;

  role: string;
  description: string;
  technologies: string[];
  features: string[];
  cover?: string;
  gallery: GalleryImage[];
}

type GalleryBrief = [title: string, description: string];

const galleryFor = (slug: string, frames: GalleryBrief[]): GalleryImage[] =>
  frames.map(([title, description], index) => ({
    title,
    description,
    src: `/assets/projects/${slug}/gallery-${String(index + 1).padStart(2, '0')}.webp`,
  }));

export const projects: Project[] = [
  {
    slug: 'ngolabor',
    title: 'Ngolabor',
    client: 'Kesbangpol Provinsi Jawa Tengah',
    url: 'https://okejateng.jatengprov.go.id/ngolabor/',
    period: 'Aug–Nov 2026',
    status: 'Online',
    cover: '/assets/projects/ngolabor/cover.webp',
    role: 'Full-stack developer on a two-person team with a UI/UX designer.',
    description:
      'An online information system for Central Java’s community organizations, pairing a public directory with regional administration and monitoring. I built it with a UI/UX designer and deployed it to the province’s Komdigi server.',
    technologies: ['Laravel 10', 'PHP 8.1', 'Alpine.js', 'Tailwind CSS', 'Vite', 'Leaflet', 'GeoJSON'],
    features: [
      'The public site brings organization search, profiles, a regional map, events, documents, and news together.',
      'Three account roles scope organization records to provincial teams, regional offices, or the organization itself.',
      'Dashboard actions calculate six-month activity, legal-document warnings, and regional summaries.',
      'Event collaboration uses asynchronous organization search; ten project-specific tests cover key public and account workflows.',
    ],
    gallery: galleryFor('ngolabor', [
      ['Executive command center', 'A province-wide dashboard brings organization metrics, GIS mapping, daily briefings, and activity monitoring together.'],
      ['Organization workspace', 'Each organization manages its own profile, members, events, and documents.'],
      ['Regional directory', 'Visitors can search, filter, and sort organization profiles across Central Java.'],
      ['Regional map', 'Leaflet and GeoJSON show organization information in its geographic context.'],
      ['Events Calendar', 'Organizational schedule map with a calendar view.'],
    ]),
  },
  {
    slug: 'klikertas',
    title: 'Klikertas',
    client: 'Pehonk Corp',
    url: 'https://klikertas.id',
    period: 'Dec 2025–Mar 2026',
    status: 'Offline',
    cover: '/assets/projects/klikertas/cover.webp',
    role: 'Solo developer, from product brief and low-fidelity design through implementation and deployment.',
    description:
      'A wedding invitation platform with a public storefront, client workspace, and admin review flow. I took it from the product brief through full-stack implementation and VPS deployment; its current operation is unverified.',
    technologies: ['Laravel 12', 'PHP 8.2', 'Livewire 4', 'Alpine.js', 'Tailwind CSS', 'DigitalOcean Spaces', 'Resend', 'Fonnte'],
    features: [
      'A transaction state machine carries orders from pending payment through review, publication, and expiry.',
      'Three invitation themes support guest-specific links, RSVP limits, wishes, and a live wish feed.',
      'Clients can import and export guest lists; Resend handles email and queued jobs send WhatsApp invitations.',
      'A daily task expires invitations after 90 days and removes their media from S3-compatible storage.',
    ],
    gallery: galleryFor('klikertas', [
      ['Template storefront', 'Visitors compare invitation themes and packages before placing an order.'],
      ['Client workspace', 'Clients edit invitation details and move their order through payment review.'],
      ['Invitation themes', 'Three themes present the same event content with different visual treatments.'],
      ['Guest experience', 'Personal links open invitations with per-guest RSVP and wish limits.'],
      ['Guest list tools', 'Spreadsheet import and export support managing invitation lists.'],
    ]),
  },
  {
    slug: 'azmov',
    title: 'Azmov',
    client: 'Azmov',
    url: 'https://azmov.id',
    period: 'Oct 2025',
    status: 'Offline',
    cover: '/assets/projects/azmov/cover.webp',
    role: 'Full-stack developer on a two-person team.',
    description:
      'A live product catalog for a custom-apparel business. Visitors browse collections and send order enquiries through WhatsApp; the site has no checkout.',
    technologies: ['Laravel 12', 'PHP 8.2', 'Livewire 3', 'Alpine.js', 'Tailwind CSS', 'Intervention Image', 'Vite'],
    features: [
      'Product pages show apparel collections with a direct WhatsApp enquiry path.',
      'A flexible category and subcategory structure accommodates collections the client adds over time.',
      'Livewire filters products by subcategory and paginates the catalog.',
      'The admin can order product images and choose which image appears in catalog previews.',
    ],
    gallery: galleryFor('azmov', [
      ['Apparel catalog', 'The public catalog groups custom sportswear and workwear into browsable collections.'],
      ['Product filtering', 'Subcategory filters narrow the catalog without a separate checkout flow.'],
      ['Product management', 'Admin image ordering controls the image used for each catalog preview.'],
    ]),
  },
  {
    slug: 'hidayatuna',
    title: 'Hidayatuna',
    client: 'Hidayatuna',
    url: 'https://hidayatuna.com',
    period: 'Nov 2025',
    status: 'Offline',
    cover: '/assets/projects/hidayatuna/cover.webp',
    role: 'Full-stack developer on a two-person team.',
    description:
      'A news and article platform for a Hidayatullah community media organization, with public discovery pages and editorial publishing tools. The site was handed over and is no longer active.',
    technologies: ['Laravel 12', 'PHP 8.2', 'Breeze', 'Alpine.js', 'Tailwind CSS', 'Sanctum', 'DataTables'],
    features: [
      'Public pages organize news by region and articles by topic, with search and related stories.',
      'Admin and editor roles separate publishing access from banner, video, and account management.',
      'Homepage caching and debounced live search support content discovery.',
      'HTML Purifier sanitizes post content; the public byline stays separate from the editing account.',
    ],
    gallery: galleryFor('hidayatuna', [
      ['Public news', 'Regional listings give readers a direct route into current news and articles.'],
      ['Editorial tools', 'Admin and editor workflows handle publishing, topics, banners, and video.'],
      ['Reading activity', 'Views, long reads, and shares contribute different weights to popular-content lists.'],
    ]),
  },
  {
    slug: 'quality-performance',
    title: 'Dashboard Monitoring Claim',
    client: 'PT Astra Otoparts Divisi Nusametal',
    period: 'First four months of internship · 2024',
    status: 'Internal',
    cover: '/assets/projects/quality-performance/cover.webp',
    role: 'Solo application implementer in Quality Claim; deployed with help from the Digitalization Section.',
    description:
      'An internal reporting system that replaced claim tracking spread across Excel with a month-filtered quality dashboard, claim workflows, and daily drilldowns.',
    technologies: ['Laravel 8', 'PHP 7.3 / 8.0', 'Bootstrap 5', 'Chart.js 4', 'Laravel Mix'],
    features: [
      'Monthly PPM, EPS-point, and case-count trends cover six customer programs: AHM, HPM, Toyota, ADM, Suzuki, and Hino.',
      'PPS/AR summaries and process-cause views connect performance indicators to claim records.',
      'Chart selections open daily reports; claim workflows track corrective actions, evidence, and status changes.',
      'Scheduled tasks move overdue open claims to Delay and clear expired BNF records with their photos.',
    ],
    gallery: galleryFor('quality-performance', [
      ['Quality dashboard', 'Monthly customer filters bring PPM, EPS points, case counts, and claim status into one view.'],
      ['Performance trends', 'Chart drilldowns take a selected trend to its daily report records.'],
      ['Claim workflow', 'Reports connect corrective actions, evidence, status changes, and attachments.'],
      ['BNF monitoring', 'Part information and recent files support the dashboard’s BNF view.'],
    ]),
  },
  {
    slug: 'ack-checksheet',
    title: 'Audit Consistency Kakotora',
    client: 'PT Astra Otoparts Nusametal Division · Quality Claim',
    period: 'Internship · 2024–2025',
    status: 'Internal',
    cover: '/assets/projects/ack-checksheet/cover.webp',
    role: 'Solo implementer; built the monitoring dashboard from scratch and developed the checksheet workflows.',
    description:
      'An internal audit dashboard and digital checksheet for quality areas, bringing area scores, submissions, history, and PIC schedules into one workflow.',
    technologies: ['Laravel 8', 'PHP 7.3 / 8.0', 'Bootstrap 5', 'Chart.js 2', 'Simple DataTables', 'jQuery'],
    features: [
      'Daily, weekly, and monthly summaries calculate audit scores by area.',
      'Auditors submit checksheet answers with supporting images and can review area history.',
      'Section, subsection, and question settings let administrators maintain the checksheet structure.',
      'PIC schedules associate a responsible person with each process and role.',
    ],
    gallery: galleryFor('ack-checksheet', [
      ['Audit overview', 'The dashboard summarizes daily, weekly, and monthly area-level scores.'],
      ['Area checksheet', 'Auditors submit answers and supporting images against configured questions.'],
      ['Area history', 'Past submissions make it possible to review an area across date ranges.'],
      ['PIC schedule', 'Process and role assignments show who is responsible for each area.'],
    ]),
  },
  {
    slug: 'pemilustifar-2024',
    title: 'Pemilu Sema STIFAR',
    client: 'SEMA STIFAR, class of 2023',
    status: 'Offline',
    cover: '/assets/projects/pemilustifar-2024/cover.webp',
    role: 'Solo full-stack developer; built before I began using LLM coding tools.',
    description:
      'A student-organization election system used for a real election, with NIM eligibility checks, separate chair and vice-chair ballots, and public results.',
    technologies: ['CodeIgniter 3.1.13', 'PHP', 'MariaDB 10.4', 'MySQLi', 'Bootstrap 5', 'Chart.js 2'],
    features: [
      'A 10-digit NIM is checked against eligible voter records before voting.',
      'Chair and vice-chair candidates appear on separate ballots with their own vision and mission.',
      'Admin tools manage voter records and election data when the voter list is not supplied.',
      'Public results show totals and participation status without linking a voter to a candidate choice.',
    ],
    gallery: galleryFor('pemilustifar-2024', [
      ['Voter entry', 'The flow validates a student number against the eligible voter records.'],
      ['Separate ballots', 'Chair and vice-chair selections use independent candidate lists.'],
      ['Public results', 'Published totals and participation status keep individual choices private.'],
    ]),
  },
  {
    slug: 'jalapangan',
    title: 'Jalapangan',
    client: 'Himpunan Mahasiswa Islam (HMI)',
    period: 'Apr–May 2026',
    status: 'Offline',
    cover: '/assets/projects/jalapangan/cover.webp',
    role: 'Full-stack developer on a two-person team; owned product planning and guided the Filament implementation.',
    description:
      'An editorial publishing site for agripreneurship reports and journals, with public article discovery and a Filament administration panel. The project was discontinued before it entered service.',
    technologies: ['Laravel 12', 'PHP 8.2', 'Filament 3', 'Tailwind CSS 4', 'Vite'],
    features: [
      'Public pages cover the homepage, articles, topic and format listings, search, and a profile.',
      'Administrators manage posts and topics through a Filament panel.',
      'Recommendations use shared topics for journals and region or title relevance for reports.',
    ],
    gallery: galleryFor('jalapangan', [
      ['Editorial homepage', 'The public landing page leads readers into reports, journals, and topics.'],
      ['Article pages', 'Reports and journals have dedicated reading pages and related-post links.'],
      ['Publishing panel', 'A Filament admin area manages articles and topics.'],
    ]),
  },
];

export const findProject = (slug?: string) => projects.find((project) => project.slug === slug);
