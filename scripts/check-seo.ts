import { articles } from "../src/data/articles";
import { SITE } from "../src/lib/seo";

const errors: string[] = [];
const seenSlugs = new Set<string>();
const seenTitles = new Set<string>();

if (SITE.url !== "https://anchorandtrail.netlify.app") {
  errors.push(`SITE.url must remain the current primary domain; found ${SITE.url}`);
}

for (const article of articles) {
  if (seenSlugs.has(article.slug)) errors.push(`Duplicate article slug: ${article.slug}`);
  seenSlugs.add(article.slug);

  if (article.seo.title.length > 60) {
    errors.push(`SEO title is ${article.seo.title.length} characters (max 60): ${article.slug}`);
  }
  if (article.seo.description.length > 160) {
    errors.push(`Meta description is ${article.seo.description.length} characters (max 160): ${article.slug}`);
  }
  if (!article.seo.title.trim()) errors.push(`Missing SEO title: ${article.slug}`);
  if (!article.seo.description.trim()) errors.push(`Missing meta description: ${article.slug}`);

  const normalizedTitle = article.seo.title.trim().toLowerCase();
  if (seenTitles.has(normalizedTitle)) errors.push(`Duplicate SEO title: ${article.seo.title}`);
  seenTitles.add(normalizedTitle);
}

if (errors.length) {
  console.error("\nAnchor & Trail SEO checks failed:\n");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`SEO checks passed: ${articles.length} article records, unique slugs and titles, title/description lengths within limits, and canonical domain verified.\n`);
