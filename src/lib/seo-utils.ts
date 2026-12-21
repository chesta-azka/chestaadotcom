export interface DynamicCopyResult {
  industry: string;
  city: string;
  title: string;
  description: string;
  hook: string;
  body: string;
  metric: string;
  metricLabel: string;
}

export function generateDynamicCopy(industryParam: string, cityParam: string): DynamicCopyResult {
  const industry = industryParam ? industryParam.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : "Enterprise";
  const city = cityParam ? cityParam.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : "Jakarta";

  return {
    industry,
    city,
    title: `Jasa Web & AI Khusus ${industry} di ${city} | Chestaa`,
    description: `Persaingan bisnis ${industry} di ${city} menuntut efisiensi tinggi. Tinggalkan proses administrasi manual dan beralihlah ke infrastruktur web cepat (<2 detik) serta sistem otomasi terintegrasi.`,
    hook: `Persaingan bisnis ${industry} di ${city} menuntut kecepatan dan kredibilitas. Infrastruktur web yang lambat dan rekap data manual menghambat pertumbuhan konversi perusahaan Anda.`,
    body: `Chestaa menghadirkan arsitektur digital berkecepatan tinggi (<2 detik) dan otomatisasi workflow khusus untuk mendukung pertumbuhan bisnis ${industry} di ${city}. Seluruh domain, server, dan basis data tetap 100% menjadi milik perusahaan Anda.`,
    metric: "Hingga 5.2x",
    metricLabel: `Peningkatan efisiensi operasional dan ROAS ${industry} di ${city}`
  };
}

export function generateServiceMetadata(industry: string, city: string) {
  const copy = generateDynamicCopy(industry, city);
  return {
    title: copy.title,
    description: copy.description,
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: `https://www.chestaa.com/services/${industry}/${city}`,
      type: 'website',
      images: [
        {
          url: 'https://picsum.photos/seed/chestaa-pseo/1200/630',
          width: 1200,
          height: 630,
          alt: copy.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      site: '@chestaadotcom',
      creator: '@chestaadotcom',
      title: copy.title,
      description: copy.description,
      images: ['https://picsum.photos/seed/chestaa-pseo/1200/630']
    }
  };
}
