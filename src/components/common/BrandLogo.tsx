import { BRAND_NAME } from '@/lib/brand';

export function BrandLogo({ size = 24 }: { size?: number }) {
  // The mark is a small static file, so next/image optimization is not needed.
  return <img src="/images/icon.png" alt={BRAND_NAME} width={size} height={size} />;
}
