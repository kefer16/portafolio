/** @type {import('next').NextConfig} */
const nextConfig = {
   output: "export",
   // One root layout per language (so each has its own <html lang>) leaves no
   // single layout to build the 404 from; this is the global 404 page.
   experimental: {
      globalNotFound: true,
   },
};

export default nextConfig;
