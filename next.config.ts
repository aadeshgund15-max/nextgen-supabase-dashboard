/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add this line to allow your local network IP
  allowedDevOrigins: ['192.168.0.101'],
};

module.exports = nextConfig;