/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
    ],
  },

  //this is  done to increase the file size to 5mb for receipt scanning
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  //ends here
};

export default nextConfig;
