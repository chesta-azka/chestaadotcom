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
    "name": "CHESTAADOTCOM",
    "legalName": "CHESTAADOTCOM (Chesta Azka Sofyan)",
    "alternateName": ["CHESTAADOTCOM"],
    "image": "https://www.chestaa.com/favicon.svg",
    "logo": "https://www.chestaa.com/favicon.svg",
    "description": "Elite B2B Software House dan Studio Arsitektur Web Next.js 15, Karyawan AI 24/7, dan Sistem Otonom di BSD City, Cisauk, Tangerang, dan Jakarta.",
    "url": "https://www.chestaa.com",
    "telephone": "+62-821-2544-7232",
    "email": "chestacode@gmail.com",
    "currenciesAccepted": "IDR",
    "paymentAccepted": "Bank Transfer",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "BSD, Tangerang Selatan",
      "addressRegion": "Banten",
      "postalCode": "15345",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.3024,
      "longitude": 106.6522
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
      { "@type": "City", "name": "BSD City" },
      { "@type": "City", "name": "Cisauk" },
      { "@type": "City", "name": "Tangerang" },
      { "@type": "City", "name": "Tangerang Selatan" },
      { "@type": "City", "name": "Gading Serpong" },
      { "@type": "City", "name": "Alam Sutera" },
      { "@type": "City", "name": "Jakarta Selatan" },
      { "@type": "City", "name": "Jakarta Pusat" }
    ],
    "sameAs": [
      "https://instagram.com/chestaadotcom"
    ],
    "knowsAbout": [
      "Next.js Web Development",
      "Agentic AI Automation",
      "Enterprise System Architecture",
      "Cloud Infrastructure SLA 99.99%",
      "Technical SEO and AEO Optimization",
      "Core Web Vitals Optimization",
      "Progressive Web Apps"
    ]
  };
};

export const generateCityGeoSchema = (cityName: string) => {
  const geoMap: Record<string, { lat: number; lng: number; region: string; postalCode?: string }> = {
    'CISAUK': { lat: -6.3262, lng: 106.6433, region: 'Kabupaten Tangerang, Banten', postalCode: '15341' },
    'RAWA-BUNTU': { lat: -6.3195, lng: 106.6896, region: 'Serpong, Kota Tangerang Selatan', postalCode: '15318' },
    'PEMALANG': { lat: -6.8927, lng: 109.3807, region: 'Kabupaten Pemalang, Jawa Tengah', postalCode: '52319' },
    'BSD-CITY': { lat: -6.3015, lng: 106.6534, region: 'Tangerang Selatan, Banten', postalCode: '15321' },
    'TANGERANG-SELATAN': { lat: -6.2888, lng: 106.7179, region: 'Banten', postalCode: '15411' },
    'GADING-SERPONG': { lat: -6.2411, lng: 106.6288, region: 'Kabupaten Tangerang', postalCode: '15810' },
  };

  const normalized = cityName.toUpperCase().replace(/\s+/g, '-');
  const geo = geoMap[normalized] || { lat: -6.3015, lng: 106.6534, region: 'Indonesia' };

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": `Jasa Pembuatan Website ${cityName} & Otomasi AI | CHESTAADOTCOM`,
    "image": "https://www.chestaa.com/favicon.svg",
    "description": `Mitra transformasi digital, jasa pembuatan website berkecepatan tinggi, dan automasi AI bisnis terbaik di wilayah ${cityName} (${geo.region}). Siap meeting tatap muka langsung.`,
    "telephone": "+62-821-2544-7232",
    "email": "chestacode@gmail.com",
    "sameAs": [
      "https://instagram.com/chestaadotcom"
    ],
    "areaServed": [
      {
        "@type": "City",
        "name": cityName
      },
      {
        "@type": "AdministrativeArea",
        "name": geo.region
      }
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": geo.lat,
      "longitude": geo.lng
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": cityName,
      "addressRegion": geo.region,
      "postalCode": geo.postalCode || "15341",
      "addressCountry": "ID"
    },
    "provider": {
      "@type": "ProfessionalService",
      "name": "CHESTAADOTCOM",
      "url": "https://www.chestaa.com"
    },
    "url": `https://www.chestaa.com/area/${cityName.toLowerCase()}`,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `Katalog Layanan Digital Chestaa - ${cityName}`,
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
      "name": "CHESTAADOTCOM"
    },
    "description": serviceDescription,
    "url": url,
    "areaServed": {
      "@type": "Country",
      "name": "Indonesia"
    }
  };
};

export const generateWebSiteSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://www.chestaa.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.chestaa.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };
};


export const generateOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.chestaa.com/#organization",
    "name": "CHESTAADOTCOM",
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

export const generateSpeakableSchema = (cssSelectors) => {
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
        { "@type": "ListItem", "position": 1, "name": "Layanan Website", "item": "https://www.chestaa.com/services" },
        { "@type": "ListItem", "position": 2, "name": "Portfolio Proyek", "item": "https://www.chestaa.com/projects" },
        { "@type": "ListItem", "position": 3, "name": "Blog & SEO", "item": "https://www.chestaa.com/blog" },
        { "@type": "ListItem", "position": 4, "name": "Kontak Kami", "item": "https://www.chestaa.com/contact" }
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
  const homeItem: BreadcrumbItemSchema = { name: 'Beranda', item: 'https://www.chestaa.com/' };

  if (cleanPath === '/') {
    return [homeItem];
  }

  // Layanan / Services detail: /layanan/:slug or /service/:slug
  if (cleanPath.startsWith('/layanan/') || cleanPath.startsWith('/service/')) {
    const slug = cleanPath.split('/')[2];
    const service = slug ? SERVICES_DATA[slug] : null;
    const title = customTitle || service?.title || (slug ? slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Detail Layanan');
    return [
      homeItem,
      { name: 'Layanan', item: 'https://www.chestaa.com/#services' },
      { name: title, item: `https://www.chestaa.com/layanan/${slug}` }
    ];
  }

  // Case Studies archive: /case-studies
  if (cleanPath === '/case-studies') {
    return [
      homeItem,
      { name: 'Studi Kasus & Rekayasa Sistem', item: 'https://www.chestaa.com/case-studies' }
    ];
  }

  // Case Study detail: /case-studies/:slug
  if (cleanPath.startsWith('/case-studies/')) {
    const slug = cleanPath.replace('/case-studies/', '').split('/')[0];
    const study = caseStudyDB.find(s => s.slug === slug);
    const title = customTitle || (study ? `${study.client} - ${study.title}` : slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    return [
      homeItem,
      { name: 'Studi Kasus', item: 'https://www.chestaa.com/case-studies' },
      { name: title, item: `https://www.chestaa.com/case-studies/${slug}` }
    ];
  }

  // Portfolio archive: /portfolio
  if (cleanPath === '/portfolio') {
    return [
      homeItem,
      { name: 'Portfolio Proyek', item: 'https://www.chestaa.com/portfolio' }
    ];
  }

  // Portfolio detail: /portfolio/:id
  if (cleanPath.startsWith('/portfolio/')) {
    const id = cleanPath.replace('/portfolio/', '').split('/')[0];
    const project = PROJECTS.find(p => p.id === id);
    const title = customTitle || (project ? project.title : id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    return [
      homeItem,
      { name: 'Portfolio', item: 'https://www.chestaa.com/portfolio' },
      { name: title, item: `https://www.chestaa.com/portfolio/${id}` }
    ];
  }

  // Blog archive: /blog
  if (cleanPath === '/blog') {
    return [
      homeItem,
      { name: 'Jurnal Teknologi & AI', item: 'https://www.chestaa.com/blog' }
    ];
  }

  // Blog detail: /blog/:slug
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '').split('/')[0];
    const article = ALL_ARTICLES.find(a => a.slug === slug);
    const title = customTitle || (article ? article.title : slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    return [
      homeItem,
      { name: 'Blog', item: 'https://www.chestaa.com/blog' },
      { name: title, item: `https://www.chestaa.com/blog/${slug}` }
    ];
  }

  // About: /about
  if (cleanPath === '/about') {
    return [
      homeItem,
      { name: 'Tentang Founder & Visi', item: 'https://www.chestaa.com/about' }
    ];
  }

  // Workflow: /workflow
  if (cleanPath === '/workflow') {
    return [
      homeItem,
      { name: 'Alur Kerja & Metodologi', item: 'https://www.chestaa.com/workflow' }
    ];
  }

  // Area: /area/:cityName
  if (cleanPath.startsWith('/area/')) {
    const rawCity = cleanPath.replace('/area/', '').split('/')[0];
    const cityName = decodeURIComponent(rawCity).replace(/-/g, ' ');
    const formattedCity = cityName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const title = customTitle || `Jasa Web & AI ${formattedCity}`;
    return [
      homeItem,
      { name: 'Cakupan Layanan', item: 'https://www.chestaa.com/#areas' },
      { name: title, item: `https://www.chestaa.com/area/${rawCity}` }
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

export const generateArticleSchema = (title: string, description: string, url: string, imageUrl: string, datePublished: string, authorName: string = "Chesta Azka Sofyan") => {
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
      "name": "CHESTAADOTCOM",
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
    "name": "CHESTAADOTCOM Journal",
    "description": "Deep dives into digital architecture, AI implementations, and enterprise solutions.",
    "publisher": {
      "@type": "Organization",
      "name": "CHESTAADOTCOM",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.chestaa.com/favicon.svg"
      }
    },
    "blogPost": articles.map(art => ({
      "@type": "BlogPosting",
      "headline": art.title,
      "description": art.desc,
      "url": `https://www.chestaa.com/blog/${art.slug}`,
      "datePublished": art.date,
      "author": {
        "@type": "Person",
        "name": art.author?.name || "Chesta Azka Sofyan"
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
      "@type": ["Organization", "LocalBusiness", "EducationalOrganization"],
      "name": "CHESTAADOTCOM Academy",
      "sameAs": "https://www.chestaa.com/academy",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "BSD Green Office Park",
        "addressLocality": "Cisauk, Tangerang",
        "addressRegion": "Banten",
        "addressCountry": "ID"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -6.3042,
        "longitude": 106.6439
      },
            "areaServed": [
        { "@type": "City", "name": "BSD City" },
        { "@type": "City", "name": "Cisauk" },
        { "@type": "City", "name": "Tangerang Selatan" },
        { "@type": "City", "name": "Tangerang" },
        { "@type": "City", "name": "Jakarta Selatan" },
        { "@type": "City", "name": "Jakarta Kota" },
        { "@type": "City", "name": "Bogor" },
        { "@type": "City", "name": "Depok" }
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
      "@type": ["Organization", "LocalBusiness", "EducationalOrganization"],
      "name": "CHESTAADOTCOM Academy",
      "sameAs": "https://www.chestaa.com/academy",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "BSD Green Office Park",
        "addressLocality": "Cisauk, Tangerang",
        "addressRegion": "Banten",
        "addressCountry": "ID"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -6.3042,
        "longitude": 106.6439
      },
            "areaServed": [
        { "@type": "City", "name": "BSD City" },
        { "@type": "City", "name": "Cisauk" },
        { "@type": "City", "name": "Tangerang Selatan" },
        { "@type": "City", "name": "Tangerang" },
        { "@type": "City", "name": "Jakarta Selatan" },
        { "@type": "City", "name": "Jakarta Kota" },
        { "@type": "City", "name": "Bogor" },
        { "@type": "City", "name": "Depok" }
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
      "name": "CHESTAADOTCOM"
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
      "name": "CHESTAADOTCOM"
    }
  };
};

export const generateHowToSchema = (name, description, steps) => {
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
      "url": `https://www.chestaa.com/workflow#step-${index + 1}`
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
      "url": "https://www.chestaa.com/about"
    },
    "publisher": {
      "@type": "Organization",
      "name": "CHESTAA",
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
      "name": "Kamus AI & Arsitektur Teknologi Chestaa",
      "url": "https://www.chestaa.com/services"
    },
    "url": url
  };
};

