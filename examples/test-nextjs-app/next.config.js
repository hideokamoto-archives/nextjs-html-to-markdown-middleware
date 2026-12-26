const path = require('node:path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Resolve the symlinked package
    config.resolve.symlinks = true;
    config.resolve.alias = {
      ...config.resolve.alias,
      'next-markdown-middleware': path.resolve(__dirname, '../../dist'),
    };
    return config;
  },
};

module.exports = nextConfig;
