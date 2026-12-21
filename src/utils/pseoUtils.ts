export interface PseoData {
  industry: string;
  city: string;
  title: string;
  description: string;
  hook: string;
  body: string;
  metric: string;
  metricLabel: string;
}

export function generateDynamicCopy(industryParam: string, cityParam: string): PseoData {
  const industry = industryParam ? industryParam.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : "Enterprise";
  const city = cityParam ? cityParam.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : "Jakarta";

  return {
    industry,
    city,
    title: `Jasa Web & AI ${industry} di ${city} | Chestaa B2B`,
    description: `Tinggalkan proses manual yang lambat. Chestaa merancang infrastruktur web berkecepatan tinggi (<2 detik) dan otomasi alur kerja untuk perusahaan ${industry} di ${city}.`,
    hook: `Persaingan bisnis ${industry} di ${city} semakin ketat. Jika website bisnis Anda masih lambat di perangkat mobile, calon klien akan beralih ke kompetitor sebelum menghubungi tim Anda.`,
    body: `Kami menghadirkan solusi teknologi terukur yang dirancang khusus untuk meningkatkan efisiensi operasional ${industry}. Dari infrastruktur website cepat hingga integrasi AI internal dan pelacakan prospek otomatis di ${city}, Chestaa membantu bisnis Anda tumbuh secara terstruktur.`,
    metric: "Hingga 4.5x",
    metricLabel: `Lonjakan konversi digital untuk ${industry} di ${city}`
  };
}
