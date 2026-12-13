const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteName = "William Eric Olson";
export const profileLinks = {
  github: "https://github.com/2xwlll",
  linkedin: "https://www.linkedin.com/in/william-olson-a6a69232b/",
};
export const siteOrigin = new URL(
  process.env.SITE_URL || (productionDomain ? `https://${productionDomain}` : "https://williamolson.vercel.app"),
).origin;
