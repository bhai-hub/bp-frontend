import React from 'react';
import PolicyDetailPage from './PolicyDetailClient';

export function generateStaticParams() {
  return [
    { countryCode: 'default' },
    { countryCode: 'All' },
    { countryCode: 'US' },
    { countryCode: 'IN' },
    { countryCode: 'DE' },
    { countryCode: 'CN' },
    { countryCode: 'GB' },
    { countryCode: 'AU' },
    { countryCode: 'FR' },
    { countryCode: 'CA' },
    { countryCode: 'SG' },
  ];
}

export default async function Page({ params }: { params: Promise<{ countryCode: string }> }) {
  const { countryCode } = await params;
  return <PolicyDetailPage initialCountryCode={countryCode} />;
}
