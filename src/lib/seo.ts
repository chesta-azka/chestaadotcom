import { SERVICES_DATA } from '../data/servicesData';
import { caseStudyDB } from './caseStudies';
import { PROJECTS } from '../data/projects';
import { ALL_ARTICLES } from '../data/blogData';

export interface BreadcrumbItemSchema {
  name: string;
  item: string;
}

export const generateFAQSchema = (faqs: { question: string; answer: string }[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

export const generateLocalBusinessSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": "https://www.chestaa.com/#localbusiness",
    "name": "chestaadotcom",
    "legalName": "chestaadotcom (Chesta Azka & Zeeshan)",
    "alternateName": ["CHESTAADOTCOM", "chestaa.com"],
    "image": "https://www.chestaa.com/favicon.svg",
    "logo": "https://www.chestaa.com/favicon.svg",
    "description": "Studio rekayasa produk digital B2B di BSD, Tangerang Selatan untuk website cepat (<2 detik), Internal AI WhatsApp dengan guardrails, dan software operasional custom tanpa biaya per-user.",
    "url": "https://www.chestaa.com",
    "telephone": "+62-821-2544-7232",
    "email": "chestacode@gmail.com",
    "founder": [
      { "@type": "Person", "@id": "https://www.chestaa.com/#founder-chesta-azka", "name": "Chesta Azka", "jobTitle": "Co-founder (Arsitektur, Produk, Teknologi)" },
      { "@type": "Person", "@id": "https://www.chestaa.com/#founder-zeeshan", "name": "Zeeshan", "jobTitle": "Co-founder (Operasional & Client Success)" }
    ],
    "paymentAccepted": "Bank Transfer",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "BSD, Tangerang Selatan",
      "addressRegion": "Banten",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    ],
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Kota Tangerang Selatan" },
      { "@type": "Place", "name": "BSD City" },
      { "@type": "AdministrativeArea", "name": "Serpong" },
      { "@type": "AdministrativeArea", "name": "Alam Sutera" },
      { "@type": "AdministrativeArea", "name": "Bintaro" },
      { "@type": "AdministrativeArea", "name": "Pamulang" },
      { "@type": "AdministrativeArea", "name": "Jurang Mangu" },
      { "@type": "AdministrativeArea", "name": "Ciputat" },
      { "@type": "AdministrativeArea", "name": "Pondok Aren" },
      { "@type": "AdministrativeArea", "name": "Lebak Bulus" },
      { "@type": "AdministrativeArea", "name": "Jakarta Selatan" },
      { "@type": "AdministrativeArea", "name": "Jabodetabek" }
    ],
    "sameAs": [
      "https://instagram.com/chestaadotcom"
    ],
    "knowsAbout": [
      "High-Speed Website Architecture (<2s)",
      "WhatsApp AI Agent & Tool-Calling",
      "Internal AI Knowledge Base with HITL Guardrails",
      "Custom B2B Operational Software & RBAC",
      "Workflow Automation (n8n & Cloud API)",
      "Technical SEO, GEO & AEO Optimization",
      "Indonesian Data Protection (UU PDP No. 27/2022)",
      "Mobile-First Web Performance Engineering"
    ]
  };
};

export const generateCityGeoSchema = (cityName: string) => {
  const geoMap: Record<string, { region: string }> = {
    'BSD-CITY': { region: 'Tangerang Selatan, Banten' },
    'TANGERANG-SELATAN': { region: 'Banten' },
    'ALAM-SUTERA': { region: 'Tangerang Selatan, Banten' },
    'BINTARO': { region: 'Tangerang Selatan, Banten' },
    'SERPONG': { region: 'Tangerang Selatan, Banten' },
    'PAMULANG': { region: 'Tangerang Selatan, Banten' },
    'JURANG-MANGU': { region: 'Pondok Aren, Tangerang Selatan' },
    'CIPUTAT': { region: 'Tangerang Selatan, Banten' },
    'LEBAK-BULUS': { region: 'Jakarta Selatan, DKI Jakarta' },
    'JAKARTA-SELATAN': { region: 'DKI Jakarta' },
    'JABODETABEK': { region: 'Greater Jakarta, Indonesia' },
  };

  const normalized = cityName.toUpperCase().replace(/\s+/g, '-');
  const geo = geoMap[normalized] || { region: 'Tangerang Selatan & Jabodetabek' };

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": `Jasa Pembuatan Website ${cityName} & Otomasi AI | chestaadotcom`,
    "image": "https://www.chestaa.com/favicon.svg",
    "description": `Mitra teknologi & studio rekayasa produk digital B2B untuk website cepat (<2 detik), Internal AI guardrails, dan software operasional custom di wilayah ${cityName} (${geo.region}).`,
    "telephone": "+62-821-2544-7232",
    "email": "chestacode@gmail.com",
    "sameAs": [
      "https://instagram.com/chestaadotcom"
    ],
    "areaServed": [
      {
        "@type": "Place",
        "name": cityName
      },
      {
        "@type": "AdministrativeArea",
        "name": geo.region
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "BSD, Tangerang Selatan",
      "addressRegion": "Banten",
      "addressCountry": "ID"
    },
    "provider": {
      "@type": "ProfessionalService",
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom",
      "url": "https://www.chestaa.com"
    },
    "url": `https://www.chestaa.com/id/area/${cityName.toLowerCase()}`,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `Katalog Layanan Digital chestaadotcom - ${cityName}`,
      "itemListElement": Object.values(SERVICES_DATA).map((service, index) => ({
        "@type": "Offer",
        "position": index + 1,
        "itemOffered": {
          "@type": "Service",
          "name": service.title,
          "description": service.subtitle
        }
      }))
    }
  };
};

export const generateServiceSchema = (serviceName: string, serviceDescription: string, url: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": serviceName,
    "provider": {
      "@type": "ProfessionalService",
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom"
    },
    "description": serviceDescription,
    "url": url,
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Tangerang Selatan" },
      { "@type": "AdministrativeArea", "name": "Jakarta Selatan" },
      { "@type": "AdministrativeArea", "name": "Jabodetabek" }
    ]
  };
};

export const generateWebSiteSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.chestaa.com/#website",
    "name": "chestaadotcom",
    "url": "https://www.chestaa.com",
    "inLanguage": ["id-ID", "en"],
    "publisher": {
      "@id": "https://www.chestaa.com/#organization"
    }
  };
};


export const generateOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.chestaa.com/#organization",
    "name": "chestaadotcom",
    "alternateName": ["CHESTAADOTCOM", "chestaa.com"],
    "url": "https://www.chestaa.com",
    "logo": "https://www.chestaa.com/favicon.svg",
    "email": "chestacode@gmail.com",
    "telephone": "+62-821-2544-7232",
    "sameAs": [
      "https://instagram.com/chestaadotcom"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-821-2544-7232",
      "email": "chestacode@gmail.com",
      "contactType": "Customer Service",
      "areaServed": "ID",
      "availableLanguage": ["Indonesian", "English"]
    }
  };
};

export const generateSpeakableSchema = (cssSelectors: string[] = ['.aeo-answer-capsule', 'h1']) => {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "url": "https://www.chestaa.com",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": cssSelectors
    }
  };
};

export const generateSiteNavigationElement = () => {
  return {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    "name": "Main Navigation",
    "about": {
      "@type": "ItemList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Layanan Website", "item": "https://www.chestaa.com/id#layanan" },
        { "@type": "ListItem", "position": 2, "name": "Portfolio Proyek", "item": "https://www.chestaa.com/id/portfolio" },
        { "@type": "ListItem", "position": 3, "name": "Blog & SEO", "item": "https://www.chestaa.com/id/blog" },
        { "@type": "ListItem", "position": 4, "name": "Audit Gratis 30 Menit", "item": "https://www.chestaa.com/id/audit-gratis" }
      ]
    }
  };
};

export const generateBreadcrumbs = (breadcrumbs: BreadcrumbItemSchema[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((bc, index) => {
      const fullUrl = bc.item.startsWith('http')
        ? bc.item
        : `https://www.chestaa.com${bc.item.startsWith('/') ? bc.item : '/' + bc.item}`;
      return {
        "@type": "ListItem",
        "position": index + 1,
        "name": bc.name,
        "item": fullUrl
      };
    })
  };
};

export const getBreadcrumbsForRoute = (pathname: string, customTitle?: string): BreadcrumbItemSchema[] => {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const homeItem: BreadcrumbItemSchema = { name: 'Beranda', item: 'https://www.chestaa.com/id' };

  if (cleanPath === '/' || cleanPath === '/id') {
    return [homeItem];
  }

  // Layanan / Services detail: /layanan/:slug or /service/:slug
  if (cleanPath.startsWith('/layanan/') || cleanPath.startsWith('/service/') || cleanPath.startsWith('/id/jasa/')) {
    const slug = cleanPath.startsWith('/id/jasa/') ? cleanPath.split('/')[3] : cleanPath.split('/')[2];
    const service = slug ? SERVICES_DATA[slug] : null;
    const title = customTitle || service?.title || (slug ? slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Detail Layanan');
    return [
      homeItem,
      { name: 'Layanan', item: 'https://www.chestaa.com/id#layanan' },
      { name: title, item: `https://www.chestaa.com/id/jasa/${slug}` }
    ];
  }

  // Case Studies archive: /case-studies
  if (cleanPath === '/case-studies' || cleanPath === '/id/studi-kasus') {
    return [
      homeItem,
      { name: 'Studi Kasus & Rekayasa Sistem', item: 'https://www.chestaa.com/id/studi-kasus' }
    ];
  }

  // Case Study detail: /case-studies/:slug
  if (cleanPath.startsWith('/case-studies/') || cleanPath.startsWith('/id/studi-kasus/')) {
    const slug = cleanPath.replace(/^(\/id\/studi-kasus\/|\/case-studies\/)/, '').split('/')[0];
    const study = caseStudyDB.find(s => s.slug === slug);
    const title = customTitle || (study ? `${study.client} - ${study.title}` : slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    return [
      homeItem,
      { name: 'Studi Kasus', item: 'https://www.chestaa.com/id/studi-kasus' },
      { name: title, item: `https://www.chestaa.com/id/studi-kasus/${slug}` }
    ];
  }

  // Portfolio archive: /portfolio
  if (cleanPath === '/portfolio' || cleanPath === '/id/portfolio') {
    return [
      homeItem,
      { name: 'Portfolio Proyek', item: 'https://www.chestaa.com/id/portfolio' }
    ];
  }

  // Portfolio detail: /portfolio/:id
  if (cleanPath.startsWith('/portfolio/') || cleanPath.startsWith('/id/portfolio/')) {
    const id = cleanPath.replace(/^(\/id\/portfolio\/|\/portfolio\/)/, '').split('/')[0];
    const project = PROJECTS.find(p => p.id === id);
    const title = customTitle || (project ? project.title : id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    return [
      homeItem,
      { name: 'Portfolio', item: 'https://www.chestaa.com/id/portfolio' },
      { name: title, item: `https://www.chestaa.com/id/portfolio/${id}` }
    ];
  }

  // Blog archive: /blog
  if (cleanPath === '/blog' || cleanPath === '/id/blog') {
    return [
      homeItem,
      { name: 'Jurnal Teknologi & AI', item: 'https://www.chestaa.com/id/blog' }
    ];
  }

  // Blog detail: /blog/:slug
  if (cleanPath.startsWith('/blog/') || cleanPath.startsWith('/id/blog/')) {
    const slug = cleanPath.replace(/^(\/id\/blog\/|\/blog\/)/, '').split('/')[0];
    const article = ALL_ARTICLES.find(a => a.slug === slug);
    const title = customTitle || (article ? article.title : slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    return [
      homeItem,
      { name: 'Blog', item: 'https://www.chestaa.com/id/blog' },
      { name: title, item: `https://www.chestaa.com/id/blog/${slug}` }
    ];
  }

  // About: /about
  if (cleanPath === '/about' || cleanPath === '/id/tentang') {
    return [
      homeItem,
      { name: 'Tentang Founder & Visi', item: 'https://www.chestaa.com/id/tentang' }
    ];
  }

  // Workflow: /workflow
  if (cleanPath === '/workflow' || cleanPath === '/id/cara-kerja') {
    return [
      homeItem,
      { name: 'Alur Kerja & Metodologi', item: 'https://www.chestaa.com/id/cara-kerja' }
    ];
  }

  // Area: /area/:cityName
  if (cleanPath.startsWith('/area/') || cleanPath.startsWith('/id/area/')) {
    const rawCity = cleanPath.replace(/^(\/id\/area\/|\/area\/)/, '').split('/')[0];
    const cityName = decodeURIComponent(rawCity).replace(/-/g, ' ');
    const formattedCity = cityName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const title = customTitle || `Jasa Web & AI ${formattedCity}`;
    return [
      homeItem,
      { name: 'Cakupan Layanan', item: 'https://www.chestaa.com/id/area' },
      { name: title, item: `https://www.chestaa.com/id/area/${rawCity}` }
    ];
  }

  // Academy: /academy
  if (cleanPath === '/academy') {
    return [
      homeItem,
      { name: 'Academy & Dokumentasi', item: 'https://www.chestaa.com/academy' }
    ];
  }

  // Academy resources: /academy/resources
  if (cleanPath === '/academy/resources') {
    return [
      homeItem,
      { name: 'Academy', item: 'https://www.chestaa.com/academy' },
      { name: 'Resource Hub & Checklist', item: 'https://www.chestaa.com/academy/resources' }
    ];
  }

  // Academy detail: /academy/:slug
  if (cleanPath.startsWith('/academy/')) {
    const slug = cleanPath.replace('/academy/', '').split('/')[0];
    return [
      homeItem,
      { name: 'Academy', item: 'https://www.chestaa.com/academy' },
      { name: customTitle || slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '), item: `https://www.chestaa.com/academy/${slug}` }
    ];
  }

  // Quiz: /quiz
  if (cleanPath === '/quiz') {
    return [
      homeItem,
      { name: 'Quiz Evaluasi Teknis', item: 'https://www.chestaa.com/quiz' }
    ];
  }

  // Quiz module: /quiz/:moduleId
  if (cleanPath.startsWith('/quiz/')) {
    const modId = cleanPath.replace('/quiz/', '').split('/')[0];
    return [
      homeItem,
      { name: 'Quiz Evaluasi', item: 'https://www.chestaa.com/quiz' },
      { name: customTitle || `Modul ${modId}`, item: `https://www.chestaa.com/quiz/${modId}` }
    ];
  }

  // Client Portal: /portal
  if (cleanPath.startsWith('/portal') || cleanPath.startsWith('/workspace') || cleanPath.startsWith('/client')) {
    return [
      homeItem,
      { name: 'Client Portal', item: 'https://www.chestaa.com/portal' }
    ];
  }

  // Fallback for any other path
  const segments = cleanPath.split('/').filter(Boolean);
  const trail: BreadcrumbItemSchema[] = [homeItem];
  let accumulated = '';
  segments.forEach((seg, i) => {
    accumulated += `/${seg}`;
    const name = (i === segments.length - 1 && customTitle)
      ? customTitle
      : seg.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    trail.push({
      name,
      item: `https://www.chestaa.com${accumulated}`
    });
  });

  return trail;
};

export const generateArticleSchema = (title: string, description: string, url: string, imageUrl: string, datePublished: string, authorName: string = "Chesta Azka") => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    },
    "headline": title,
    "description": description,
    "image": imageUrl,
    "author": {
      "@type": "Person",
      "name": authorName
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.chestaa.com/favicon.svg"
      }
    },
    "datePublished": datePublished
  };
};

export const generateBlogSchema = (articles: any[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "chestaadotcom Journal",
    "description": "Catatan praktis arsitektur web cepat (<2 detik), Internal AI guardrails, dan software operasional B2B.",
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.chestaa.com/favicon.svg"
      }
    },
    "blogPost": articles.map(art => ({
      "@type": "BlogPosting",
      "headline": art.title,
      "description": art.desc,
      "url": `https://www.chestaa.com/id/blog/${art.slug}`,
      "datePublished": art.date,
      "author": {
        "@type": "Person",
        "name": art.author?.name || "Chesta Azka"
      }
    }))
  };
};

export const generateCourseSchema = (courseName: string, description: string, url: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": courseName,
    "description": description,
    "provider": {
      "@type": ["Organization", "EducationalOrganization"],
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom",
      "sameAs": "https://www.chestaa.com/id/tentang",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "BSD, Tangerang Selatan",
        "addressRegion": "Banten",
        "addressCountry": "ID"
      },
      "areaServed": [
        { "@type": "Place", "name": "BSD City" },
        { "@type": "AdministrativeArea", "name": "Tangerang Selatan" },
        { "@type": "AdministrativeArea", "name": "Bintaro" },
        { "@type": "AdministrativeArea", "name": "Alam Sutera" },
        { "@type": "AdministrativeArea", "name": "Pamulang" },
        { "@type": "AdministrativeArea", "name": "Jurang Mangu" },
        { "@type": "AdministrativeArea", "name": "Lebak Bulus" },
        { "@type": "AdministrativeArea", "name": "Jakarta Selatan" },
        { "@type": "AdministrativeArea", "name": "Jabodetabek" }
      ]
    },
    "url": url
  };
};

export const generateQuizSchema = (quizName: string, description: string, url: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "Quiz",
    "name": quizName,
    "description": description,
    "url": url,
    "about": {
      "@type": "Thing",
      "name": "Tech & Web Development Assessment"
    },
    "provider": {
      "@type": ["Organization", "EducationalOrganization"],
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom",
      "sameAs": "https://www.chestaa.com/id/tentang",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "BSD, Tangerang Selatan",
        "addressRegion": "Banten",
        "addressCountry": "ID"
      },
      "areaServed": [
        { "@type": "Place", "name": "BSD City" },
        { "@type": "AdministrativeArea", "name": "Tangerang Selatan" },
        { "@type": "AdministrativeArea", "name": "Bintaro" },
        { "@type": "AdministrativeArea", "name": "Alam Sutera" },
        { "@type": "AdministrativeArea", "name": "Pamulang" },
        { "@type": "AdministrativeArea", "name": "Jurang Mangu" },
        { "@type": "AdministrativeArea", "name": "Lebak Bulus" },
        { "@type": "AdministrativeArea", "name": "Jakarta Selatan" },
        { "@type": "AdministrativeArea", "name": "Jabodetabek" }
      ]
    }
  };
};

export const generateCaseStudySchema = (title: string, description: string, url: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "url": url,
    "genre": "Case Study",
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom"
    }
  };
};

export const generatePortfolioSchema = (projectName: string, description: string, url: string, imageUrl: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": projectName,
    "description": description,
    "url": url,
    "image": imageUrl,
    "author": {
      "@type": "Organization",
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom"
    }
  };
};

export const generateHowToSchema = (name: string, description: string, steps: Array<{ title: string; desc: string }>) => {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": name,
    "description": description,
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.title,
      "text": step.desc,
      "url": `https://www.chestaa.com/id/cara-kerja#step-${index + 1}`
    }))
  };
};

export const generateInsightArticleSchema = (article: {
  title: string;
  seoDescription: string;
  slug: string;
  date: string;
  author: string;
  category: string;
  coverImage?: string;
}) => {
  const url = `https://www.chestaa.com/insights/${article.slug}`;
  const image = article.coverImage && article.coverImage.startsWith('http')
    ? article.coverImage
    : `https://www.chestaa.com${article.coverImage || '/favicon.svg'}`;

  return {
    "@context": "https://schema.org",
    "@type": ["Article", "TechArticle"],
    "@id": `${url}#article`,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    },
    "headline": article.title,
    "description": article.seoDescription,
    "image": image,
    "datePublished": article.date,
    "dateModified": article.date,
    "articleSection": article.category,
    "inLanguage": "id-ID",
    "author": {
      "@type": "Person",
      "name": article.author || "Chesta Azka",
      "jobTitle": "Principal Systems Architect",
      "url": "https://www.chestaa.com/id/tentang"
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.chestaa.com/#organization",
      "name": "chestaadotcom",
      "url": "https://www.chestaa.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.chestaa.com/favicon.svg"
      }
    }
  };
};

export const generateGlossarySchema = (term: {
  term: string;
  slug: string;
  definition: string;
  category: string;
}) => {
  const url = `https://www.chestaa.com/kamus-ai-teknologi/${term.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": `${url}#term`,
    "name": term.term,
    "description": term.definition,
    "inDefinedTermSet": {
      "@type": "DefinedTermSet",
      "name": "Kamus AI & Arsitektur Teknologi chestaadotcom",
      "url": "https://www.chestaa.com/id#layanan"
    },
    "url": url
  };
};

