/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Fully static site: `next build` writes the deployable site to ./out (Firebase Hosting)
  output: 'export',
  // Ensure Lenis and GSAP are properly handled in client components
  transpilePackages: ['gsap', 'lenis']
};

export default nextConfig;
