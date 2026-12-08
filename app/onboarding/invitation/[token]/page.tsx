import React from 'react';
import InvitationAcceptancePage from './InvitationClient';

export function generateStaticParams() {
  return [{ token: 'default' }];
}

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <InvitationAcceptancePage initialToken={token} />;
}
