// src/lib/metadata.ts
import type { Metadata } from 'next';

export const homePageMetadata: Metadata = {
  title: 'Startup Studio | Building startups of the future',
  description: 'We launch and scale innovative startups. Join us in shaping the future.',
  keywords: 'startups, startup studio, innovation, venture, ideas, investment',
  openGraph: {
    title: 'Startup Studio | Building startups of the future',
    description: 'We launch and scale innovative startups. Join us in shaping the future.',
    url: '/',
    siteName: 'Startup Studio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Startup Studio | Building startups of the future',
    description: 'We launch and scale innovative startups. Join us in shaping the future.',
  },
};