import React from 'react';
import OrganizationDetailPage from './OrganizationDetailClient';

export function generateStaticParams() {
  return [{ id: 'default' }];
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrganizationDetailPage initialId={id} />;
}
