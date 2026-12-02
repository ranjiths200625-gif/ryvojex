import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';
import mongoose from 'mongoose';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
import connectDB from '../config/db.js';
import businessConfig from '../config/businessConfig.js';
import Admin from '../models/Admin.js';
import Settings from '../models/Settings.js';
import Service from '../models/Service.js';
import Portfolio from '../models/Portfolio.js';
import CaseStudy from '../models/CaseStudy.js';
import Testimonial from '../models/Testimonial.js';

const seedDatabase = async () => {
  try {
    await connectDB();

    // 1. Seed Initial Admin (idempotent)
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@ryvojex.com').toLowerCase();
    const adminUsername = process.env.ADMIN_USERNAME || 'ryvojex_admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Ryvojex@2026!';

    const existingAdmin = await Admin.findOne({
      $or: [{ email: adminEmail }, { username: adminUsername }],
    });

    if (!existingAdmin) {
      await Admin.create({
        username: adminUsername,
        email: adminEmail,
        password: adminPassword,
        role: 'superadmin',
      });
      console.log(`Seeded initial admin account (${adminEmail})`);
    } else {
      console.log(`Admin account already exists (${existingAdmin.email})`);
    }

    // 2. Seed Settings (idempotent)
    const existingSettings = await Settings.findOne({ singletonKey: 'default' });
    if (!existingSettings) {
      await Settings.create({
        singletonKey: 'default',
        businessName: businessConfig.businessName,
        tagline: businessConfig.tagline,
        email: businessConfig.email,
        whatsapp: businessConfig.whatsapp,
        instagram: businessConfig.instagram,
        socialLinks: businessConfig.socialLinks,
      });
      console.log('Seeded default business settings');
    }

    // 3. Seed 5 Core Services (idempotent)
    const coreServices = [
      {
        title: 'Website Development',
        slug: 'website-development',
        description:
          'Business websites, portfolio websites, landing pages and responsive websites engineered for speed, SEO, and modern user experience.',
        icon: 'Globe',
        features: [
          'Business & Corporate Websites',
          'High-Converting Landing Pages',
          'Interactive Portfolio Websites',
          'Mobile-First Responsive Layouts',
          'SEO-Ready Semantic Architecture',
        ],
        published: true,
        order: 1,
      },
      {
        title: 'Poster Design',
        slug: 'poster-design',
        description:
          'Promotional posters, event posters and social media creatives crafted to capture attention and elevate brand campaigns.',
        icon: 'Layers',
        features: [
          'Promotional Campaign Posters',
          'Event & Launch Key Visuals',
          'Social Media Carousel & Ad Creatives',
          'Print-Ready High-Resolution Layouts',
          'Custom Typography & Lighting',
        ],
        published: true,
        order: 2,
      },
      {
        title: 'Logo Design',
        slug: 'logo-design',
        description:
          'Custom logos, branding and visual identity systems built to make your business memorable across digital and print touchpoints.',
        icon: 'PenTool',
        features: [
          'Original Custom Logo Concepts',
          'Brand Color & Typography Guides',
          'Minimalist & Futuristic Monograms',
          'Vector Source Files (SVG, AI, PDF)',
          'Social & Favicon Kit',
        ],
        published: true,
        order: 3,
      },
      {
        title: 'Photo Editing',
        slug: 'photo-editing',
        description:
          'Retouching, background removal and creative editing that transform raw photographs into studio-grade visual assets.',
        icon: 'Image',
        features: [
          'High-End Portrait & Product Retouching',
          'Precision Background Removal & Masking',
          'Color Grading & Mood Enhancement',
          'Composite & Creative Manipulation',
          'E-Commerce Visual Optimization',
        ],
        published: true,
        order: 4,
      },
      {
        title: 'Video Editing',
        slug: 'video-editing',
        description:
          'Reels, shorts, promotional videos and cinematic editing with crisp pacing, sound design, and modern motion graphics.',
        icon: 'Film',
        features: [
          'Instagram Reels & YouTube Shorts',
          'Brand Promotional Videos',
          'Cinematic Cuts & Color Grading',
          'Dynamic Subtitles & Motion Graphics',
          'Sound Sync & Audio Polish',
        ],
        published: true,
        order: 5,
      },
    ];

    for (const svc of coreServices) {
      await Service.updateOne({ slug: svc.slug }, { $setOnInsert: svc }, { upsert: true });
    }
    console.log('Verified core 5 services');

    // 4. Seed Sample Portfolio Projects (clearly marked isSample: true)
    const sampleProjects = [
      {
        title: 'Nexora SaaS Platform Interface (Sample Work)',
        slug: 'nexora-saas-platform-sample',
        category: 'Websites',
        description:
          'Sample demonstration project showcasing a dark-mode B2B SaaS marketing site and interactive product dashboard concept with responsive architecture.',
        thumbnail: { url: '/samples/sample-web-1.svg', publicId: '' },
        gallery: [
          { url: '/samples/sample-web-1.svg', publicId: '' },
          { url: '/samples/sample-web-2.svg', publicId: '' },
        ],
        tools: ['React', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
        featured: true,
        published: true,
        isSample: true,
        liveUrl: '',
      },
      {
        title: 'Aether Tech Summit Keynote Poster (Sample Work)',
        slug: 'aether-tech-summit-poster-sample',
        category: 'Posters',
        description:
          'Sample promotional poster series designed with futuristic purple volumetric lighting, geometric grid alignment, and high-contrast event typography.',
        thumbnail: { url: '/samples/sample-poster-1.svg', publicId: '' },
        gallery: [{ url: '/samples/sample-poster-1.svg', publicId: '' }],
        tools: ['Adobe Photoshop', 'Illustrator', 'Typography'],
        featured: true,
        published: true,
        isSample: true,
        liveUrl: '',
      },
      {
        title: 'Veloce Labs Monogram & Brand Mark (Sample Work)',
        slug: 'veloce-labs-logo-sample',
        category: 'Logos',
        description:
          'Sample custom logo and identity concept featuring a modular geometric symbol, monochrome scalability, and neon-accented digital brand guidelines.',
        thumbnail: { url: '/samples/sample-logo-1.svg', publicId: '' },
        gallery: [{ url: '/samples/sample-logo-1.svg', publicId: '' }],
        tools: ['Adobe Illustrator', 'Vector Grid', 'Brand Guidelines'],
        featured: true,
        published: true,
        isSample: true,
        liveUrl: '',
      },
      {
        title: 'Obsidian Studio Product Retouching (Sample Work)',
        slug: 'obsidian-product-retouch-sample',
        category: 'Photo Editing',
        description:
          'Sample commercial photo retouching and lighting enhancement demonstrating precision background extraction, specular highlights, and color calibration.',
        thumbnail: { url: '/samples/sample-photo-1.svg', publicId: '' },
        gallery: [{ url: '/samples/sample-photo-1.svg', publicId: '' }],
        tools: ['Adobe Photoshop', 'Lightroom', 'Color Grading'],
        featured: false,
        published: true,
        isSample: true,
        liveUrl: '',
      },
      {
        title: 'Pulse Launch Teaser & Reel Cut (Sample Work)',
        slug: 'pulse-launch-reel-sample',
        category: 'Video Editing',
        description:
          'Sample vertical reel and promotional launch teaser built around beat-synced transitions, kinetic captions, and cinematic dark color grading.',
        thumbnail: { url: '/samples/sample-video-1.svg', publicId: '' },
        gallery: [{ url: '/samples/sample-video-1.svg', publicId: '' }],
        tools: ['Premiere Pro', 'After Effects', 'Sound Design'],
        featured: true,
        published: true,
        isSample: true,
        liveUrl: '',
      },
      {
        title: 'Kinetix Creative Agency Portfolio (Sample Work)',
        slug: 'kinetix-agency-portfolio-sample',
        category: 'Websites',
        description:
          'Sample interactive agency landing page concept featuring glassmorphic UI cards, smooth scroll choreography, and conversion-focused enquiry flows.',
        thumbnail: { url: '/samples/sample-web-2.svg', publicId: '' },
        gallery: [{ url: '/samples/sample-web-2.svg', publicId: '' }],
        tools: ['React', 'Vite', 'Tailwind CSS', 'Express'],
        featured: false,
        published: true,
        isSample: true,
        liveUrl: '',
      },
    ];

    for (const proj of sampleProjects) {
      await Portfolio.updateOne({ slug: proj.slug }, { $setOnInsert: proj }, { upsert: true });
    }
    console.log('Verified sample portfolio projects');

    // 5. Seed Sample Case Studies
    const sampleCaseStudies = [
      {
        title: 'Nexora SaaS Web Experience & Visual System (Sample Case Study)',
        slug: 'nexora-saas-web-experience-sample',
        category: 'Websites',
        overview:
          'A sample end-to-end digital product web concept crafted to demonstrate how RYVOJEX structures discovery, visual direction, responsive engineering, and conversion UX for technology brands.',
        requirements:
          'Create a futuristic dark-interface web presence capable of explaining complex workflows cleanly, supporting fast mobile loading, and guiding visitors seamlessly toward project enquiries.',
        approach:
          'We combined a restrained #08080D canvas with high-contrast #6C3BFF lighting accents, modular glassmorphic component cards, and clear typographic hierarchy using Poppins and Inter.',
        designProcess:
          '01 Discovery & Wireframing -> 02 Design System & Component Tokens -> 03 Interactive Prototyping -> 04 Responsive React & API Implementation -> 05 Cross-Device QA.',
        outcome:
          'Delivered a cohesive sample blueprint featuring fast page transitions, accessible contrast ratios, structured enquiry capture, and scalable backend architecture.',
        images: [
          {
            url: '/samples/sample-web-1.svg',
            publicId: '',
            caption: 'Hero & Dashboard Concept View (Sample)',
          },
          {
            url: '/samples/sample-web-2.svg',
            publicId: '',
            caption: 'Responsive Modular Grid Concept (Sample)',
          },
        ],
        tools: ['React', 'Tailwind CSS', 'Framer Motion', 'MongoDB'],
        isSample: true,
        published: true,
      },
      {
        title: 'Aether Summit Event Branding & Poster Suite (Sample Case Study)',
        slug: 'aether-summit-branding-sample',
        category: 'Posters',
        overview:
          'A sample event branding and promotional visual kit created to showcase cohesive multi-format artwork spanning keynotes, social teasers, and brand marks.',
        requirements:
          'Develop an unmistakable visual identity adaptable across vertical social formats, large-format promotional posters, and minimalist monochrome brand badges.',
        approach:
          'Built around a geometric emblem and glowing violet depth layers so every asset remains immediately recognizable across digital screens and print.',
        designProcess:
          'Concept Sketching -> Geometric Grid Construction -> Lighting & Texture Passes -> Multi-Format Asset Export.',
        outcome:
          'Produced a unified sample campaign suite demonstrating print-ready clarity and bold digital visual hierarchy.',
        images: [
          {
            url: '/samples/sample-poster-1.svg',
            publicId: '',
            caption: 'Event Key Visual Poster (Sample)',
          },
          {
            url: '/samples/sample-logo-1.svg',
            publicId: '',
            caption: 'Monogram & Identity Lockup (Sample)',
          },
        ],
        tools: ['Illustrator', 'Photoshop', 'Visual Identity'],
        isSample: true,
        published: true,
      },
    ];

    for (const cs of sampleCaseStudies) {
      await CaseStudy.updateOne({ slug: cs.slug }, { $setOnInsert: cs }, { upsert: true });
    }
    console.log('Verified sample case studies');

    // 6. Seed Sample Placeholder Testimonials (clearly marked isSample: true)
    const testimonialCount = await Testimonial.countDocuments();
    if (testimonialCount === 0) {
      await Testimonial.insertMany([
        {
          clientName: 'Placeholder Client Review 01',
          clientRole: 'Sample Placeholder — Startup Founder',
          content:
            'Sample placeholder testimonial: Replace this entry in the Admin Dashboard once genuine client feedback is collected. Represents the clean layout and rating display for verified client reviews.',
          rating: 5,
          published: true,
          isSample: true,
        },
        {
          clientName: 'Placeholder Client Review 02',
          clientRole: 'Sample Placeholder — Brand Director',
          content:
            'Sample placeholder testimonial: Managed directly via MongoDB and the RYVOJEX Admin Panel. Admin can edit, publish, unpublish, or replace placeholders with authentic customer stories anytime.',
          rating: 5,
          published: true,
          isSample: true,
        },
        {
          clientName: 'Placeholder Client Review 03',
          clientRole: 'Sample Placeholder — Content Creator',
          content:
            'Sample placeholder testimonial: Designed to showcase how verified client endorsements appear across desktop and mobile devices without fabricating real customer claims.',
          rating: 5,
          published: true,
          isSample: true,
        },
      ]);
      console.log('Seeded sample placeholder testimonials');
    }

    console.log('Database seeding completed successfully.');
  } catch (error) {
    console.error('Database seeding failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
