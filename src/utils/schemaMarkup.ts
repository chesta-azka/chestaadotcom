export interface ServiceSchemaInput {
  name: string;
  description: string;
  url: string;
  providerName?: string;
}

export function generateServiceSchema(input: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": input.name,
    "description": input.description,
    "url": input.url,
    "provider": {
      "@type": "ProfessionalService",
      "@id": "https://www.chestaa.com/#organization",
      "name": input.providerName || "CHESTAADOTCOM",
      "url": "https://www.chestaa.com",
      "email": "chestacode@gmail.com",
      "telephone": "+62-821-2544-7232",
      "sameAs": ["https://instagram.com/chestaadotcom"],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "BSD, Tangerang Selatan",
        "addressRegion": "Banten",
        "addressCountry": "ID"
      }
    },
    "areaServed": {
      "@type": "Country",
      "name": "Indonesia"
    }
  };
}

export function injectSchemaScript(schemaData: object, id: string = 'dynamic-schema') {
  if (typeof window === 'undefined') return;

  // Remove existing if present
  const existing = document.getElementById(id);
  if (existing) {
    existing.remove();
  }

  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.text = JSON.stringify(schemaData);
  document.head.appendChild(script);
}
