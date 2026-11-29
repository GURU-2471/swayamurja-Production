import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solar Guide, Subsidy & ROI Knowledge Hub | SwayamUrja Renewable Energy',
  description:
    'Comprehensive bilingual guides on PM Surya Ghar ₹78,000 subsidy, MSEDCL net metering, Pune rooftop solar pricing & ROI, C&I tax depreciation, BESS, and O&M audits.',
  alternates: {
    canonical: 'https://swayamurja.com/solar-guide',
    languages: {
      'en-IN': 'https://swayamurja.com/solar-guide',
      'mr-IN': 'https://swayamurja.com/solar-guide',
    },
  },
  openGraph: {
    title: 'Solar Guide & Clean Energy Knowledge Hub | SwayamUrja',
    description:
      'Explore PM Surya Ghar subsidy slabs, MSEDCL net metering steps, rooftop solar ROI tables, C&I solar, BESS, and O&M guides by SwayamUrja.',
    url: 'https://swayamurja.com/solar-guide',
    type: 'website',
  },
};

const BREADCRUMB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://swayamurja.com/' },
    { '@type': 'ListItem', position: 2, name: 'Solar Guide', item: 'https://swayamurja.com/solar-guide' },
  ],
};

export default function SolarGuideLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      {children}
    </>
  );
}
