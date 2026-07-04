/**
 * Barrel exports for SEO components.
 * Usage:  import { JsonLd, PhysicianSchema, buildPageMetadata } from "@/components/seo";
 */

export { JsonLd } from "./JsonLd";
export { PhysicianSchema } from "./PhysicianSchema";
export { ServiceSchema } from "./ServiceSchema";
export { ArticleSchema } from "./ArticleSchema";
export { BreadcrumbSchema, type BreadcrumbItem } from "./BreadcrumbSchema";
export {
  buildPageMetadata,
  buildHomeMetadata,
  type BuildMetadataInput,
  type Locale,
} from "./metadata";
