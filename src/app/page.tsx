// src/app/page.tsx
import { homePageMetadata } from '@/lib/metadata';
import HomePageClient from './HomePageClient';

export const metadata = homePageMetadata;

export default function HomePage() {
  return <HomePageClient />;
}