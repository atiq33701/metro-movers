/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    return [
      {
        source: '/moving-services',
        destination: '/Service',
        statusCode: 301,
      },
    ];
  },
};
