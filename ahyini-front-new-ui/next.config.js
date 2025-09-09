/** @type {import('next').NextConfig} */
const { i18n } = require("./next-i18next.config");

const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  i18n,
  env: {
    FB_APP_ID: process.env.FB_APP_ID,
    GOOGLE_CLIENT_ID:
      "171398514934-1n4p4m8l6g4ddb5tk0phn5qs4fp2rvv2.apps.googleusercontent.com",
    GOOGLE_CLIENT_SECRET: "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",
    SERVER_URL: process.env.SERVER_URL,
  },
  images: {
    domains: [
      process.env.SERVER_DOMAIN,
      "localhost",
      "127.0.0.1",
      "192.168.1.14",
      "scontent.cdninstagram.com",
      "video.cdninstagram.com",
      "img.freepik.com",
    ],
  },
};

module.exports = nextConfig;
