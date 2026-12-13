const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteOrigin = new URL(
  process.env.SITE_URL || (productionDomain ? `https://${productionDomain}` : "https://githubportfolio-tan.vercel.app"),
).origin;
