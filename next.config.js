// Builds the site as plain files in out/, so any host can serve it for free.
/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { loader: 'custom', loaderFile: './lib/photo-loader.ts', imageSizes: [384], deviceSizes: [640, 1200, 2000] },
};
