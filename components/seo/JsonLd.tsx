/**
 * Generic JSON-LD wrapper. Server-renders a <script type="application/ld+json">.
 * Usage:
 *   <JsonLd data={{ "@context": "https://schema.org", ... }} />
 */

interface JsonLdProps {
  data: unknown;
  /** Optional unique id for the script tag — useful when multiple schemas on same page */
  id?: string;
}

export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      id={id}
      // schema.org JSON-LD is safe to inject as-is
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
