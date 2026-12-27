import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/webp"],
    // Images uploaded from SAG (Supabase Storage, public "website-assets"
    // bucket) of our own two projects, staging and production. Not every
    // supabase.co address: anyone can open a project there and have this
    // site fetch and resize their files.
    remotePatterns: ["kiywmkurvypngskgdjga", "lbfcdvyyidtriyeipjwq"].map((project) => ({
      protocol: "https",
      hostname: `${project}.supabase.co`,
      pathname: "/storage/v1/object/public/website-assets/**",
    })),
  },
};

export default withNextIntl(nextConfig);
