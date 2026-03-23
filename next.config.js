/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ['en', 'he'],
    defaultLocale: 'en',
  },
};

module.exports = nextConfig;
