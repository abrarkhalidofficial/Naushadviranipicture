// Deployed on Vercel (served from the site root)
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  env: { NEXT_PUBLIC_BASE_PATH: '' },
};

export default nextConfig;
