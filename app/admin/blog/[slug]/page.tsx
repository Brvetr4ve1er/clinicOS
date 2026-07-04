import { notFound } from "next/navigation";
import { BlogEditor } from "@/components/admin/BlogEditor";
import { getBlogDraftBySlug, MOCK_BLOG_DRAFTS } from "@/lib/admin/blog-mock";

export function generateStaticParams() {
  return MOCK_BLOG_DRAFTS.map((d) => ({ slug: d.slug }));
}

export default function EditBlogPage({ params }: { params: { slug: string } }) {
  const draft = getBlogDraftBySlug(params.slug);
  if (!draft) notFound();
  return <BlogEditor mode="edit" initial={draft} />;
}
