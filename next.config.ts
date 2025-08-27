// next.config.ts
import { i18n } from './next-i18next.config';
import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  i18n,
  images: {
    domains: [
      'storage.googleapis.com',
      'picnie-data.s3.ap-south-1.amazonaws.com',
      'idpdefault.s3.ap-south-1.amazonaws.com',
      'data-flair.training',
      'instructor-academy.onlinecoursehost.com',
      'randomuser.me', // <-- add this
    ],
  },
};

export default nextConfig;
