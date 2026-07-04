"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Eye, Save, CheckCircle2, Image as ImageIcon, Calendar, Clock, Tags } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { BlogDraft, BlogCategory, BlogStatus } from "@/lib/admin/types";
import { BLOG_CATEGORIES } from "@/lib/admin/blog-mock";
import { TODAY } from "@/lib/admin/mock";
import { slugify, readingTime } from "@/lib/utils";

export interface BlogEditorProps {
  /** Existing draft to edit; pass null/undefined for create. */
  initial?: BlogDraft | null;
  /** Page mode — controls header copy and slug auto-fill. */
  mode: "create" | "edit";
}

export function BlogEditor({ initial, mode }: BlogEditorProps) {
  const today = TODAY.toISOString().slice(0, 10);

  const [title, setTitle] = React.useState(initial?.title ?? "");
  const [slug, setSlug] = React.useState(initial?.slug ?? "");
  const [slugLocked, setSlugLocked] = React.useState(mode === "edit");
  const [category, setCategory] = React.useState<BlogCategory>(initial?.category ?? "Diabète");
  const [excerpt, setExcerpt] = React.useState(initial?.excerpt ?? "");
  const [coverImage, setCoverImage] = React.useState(initial?.coverImage ?? "");
  const [body, setBody] = React.useState(initial?.body ?? "");
  const [status, setStatus] = React.useState<BlogStatus>(initial?.status ?? "draft");
  const [date, setDate] = React.useState(initial?.date ?? today);

  const [showPreview, setShowPreview] = React.useState(false);
  const [saved, setSaved] = React.useState(false);

  // Auto-slug from title (until user edits slug manually)
  React.useEffect(() => {
    if (!slugLocked) {
      setSlug(slugify(title));
    }
  }, [title, slugLocked]);

  const rt = readingTime(body || excerpt);

  const handleSave = (e?: React.FormEvent) => {
    e?.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const handlePublishToggle = () => {
    setStatus((s) => (s === "draft" ? "published" : "draft"));
  };

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      {/* Sticky toolbar */}
      <div className="sticky top-14 z-20 -mx-4 md:-mx-6 lg:-mx-8 border-b border-border bg-background/85 px-4 md:px-6 lg:px-8 py-3 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2 justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/blog">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Articles</span>
              </Link>
            </Button>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {mode === "create" ? "Nouvel article" : "Modifier"}
              </p>
              <p className="font-display text-base text-foreground leading-tight truncate">
                {title || "Sans titre"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={status === "published" ? "success" : "warning"}>
              {status === "published" ? "Publié" : "Brouillon"}
            </Badge>
            <Button variant="outline" size="sm" onClick={() => setShowPreview((s) => !s)}>
              <Eye className="h-4 w-4" />
              {showPreview ? "Masquer aperçu" : "Aperçu"}
            </Button>
            <Button size="sm" onClick={() => handleSave()}>
              {saved ? <CheckCircle2 className="h-4 w-4" /> : <Save className="h-4 w-4" />}
              {saved ? "Enregistré" : "Enregistrer"}
            </Button>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className={cn(
          "mt-6 grid gap-6",
          showPreview ? "lg:grid-cols-2" : "lg:grid-cols-[1fr_320px]"
        )}
      >
        {/* Main column */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="blog-title">Titre</Label>
            <Input
              id="blog-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titre de l'article"
              className="mt-1.5 h-12 text-base"
            />
          </div>

          <div>
            <Label htmlFor="blog-slug">Slug · URL</Label>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">/blog/</span>
              <Input
                id="blog-slug"
                value={slug}
                onChange={(e) => {
                  setSlug(slugify(e.target.value));
                  setSlugLocked(true);
                }}
                placeholder="auto-genere-depuis-le-titre"
                className="flex-1"
              />
              {!slugLocked && (
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">auto</span>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="blog-excerpt">Résumé</Label>
            <Textarea
              id="blog-excerpt"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
              placeholder="Une phrase qui résume l'article — affichée dans les cartes du blog."
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="blog-body">Corps de l'article (MDX)</Label>
            <Textarea
              id="blog-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={20}
              placeholder={`## Titre de section\n\nVotre texte ici.\n\n- Liste\n- À puces`}
              className="mt-1.5 font-mono text-[13px] leading-relaxed"
            />
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              Syntaxe Markdown étendue (MDX). Titres `##`, listes `-`, gras `**...**`.
            </p>
          </div>
        </div>

        {/* Right rail — settings or preview */}
        <aside className="space-y-4">
          {showPreview ? (
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-[11px] uppercase tracking-wider font-medium text-muted-foreground mb-3">
                Aperçu
              </p>
              <Badge variant="outline">{category}</Badge>
              <h2 className="mt-3 font-display text-2xl text-foreground leading-tight">
                {title || "Sans titre"}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Par Dr Brahim Cherfia · {date} · {rt} min de lecture
              </p>
              {excerpt ? (
                <p className="mt-3 text-sm text-foreground/80 italic border-l-2 border-primary pl-3">
                  {excerpt}
                </p>
              ) : null}
              <Separator className="my-4" />
              <article className="prose prose-sm max-w-none">
                <MarkdownLite source={body || "Commencez à rédiger pour voir l'aperçu."} />
              </article>
            </div>
          ) : (
            <>
              {/* Publish card */}
              <div className="rounded-2xl border border-border bg-card p-4">
                <h3 className="font-display text-sm text-foreground mb-3">Publication</h3>
                <div className="flex items-center justify-between gap-3 py-1.5">
                  <Label htmlFor="publish-toggle" className="text-xs">
                    Publier l'article
                  </Label>
                  <button
                    id="publish-toggle"
                    type="button"
                    onClick={handlePublishToggle}
                    role="switch"
                    aria-checked={status === "published"}
                    className={cn(
                      "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      status === "published"
                        ? "bg-primary border-primary"
                        : "bg-muted border-border"
                    )}
                  >
                    <span
                      className={cn(
                        "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition-transform mt-px",
                        status === "published" ? "translate-x-4" : "translate-x-0.5"
                      )}
                    />
                  </button>
                </div>
                <Separator className="my-2" />
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" /> Date
                    </span>
                    <Input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="h-8 w-32 text-xs"
                    />
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" /> Lecture
                    </span>
                    <span className="text-foreground tabular-nums">{rt} min</span>
                  </div>
                </div>
              </div>

              {/* Category */}
              <div className="rounded-2xl border border-border bg-card p-4">
                <h3 className="font-display text-sm text-foreground mb-3 inline-flex items-center gap-2">
                  <Tags className="h-3.5 w-3.5 text-primary" />
                  Catégorie
                </h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {BLOG_CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={cn(
                        "rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors text-center",
                        category === c
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cover image */}
              <div className="rounded-2xl border border-border bg-card p-4">
                <h3 className="font-display text-sm text-foreground mb-3 inline-flex items-center gap-2">
                  <ImageIcon className="h-3.5 w-3.5 text-primary" />
                  Image de couverture
                </h3>
                <Input
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="/images/blog/mon-article.jpg"
                  className="text-xs"
                />
                <div className="mt-2 aspect-video rounded-md border border-dashed border-border bg-muted/30 flex items-center justify-center">
                  {coverImage ? (
                    <p className="text-[10px] text-muted-foreground px-3 text-center truncate w-full">
                      {coverImage}
                    </p>
                  ) : (
                    <p className="text-[10px] text-muted-foreground">Aucune image</p>
                  )}
                </div>
              </div>
            </>
          )}
        </aside>
      </form>
    </div>
  );
}

// ---------- Tiny Markdown renderer (preview only — not the public renderer) ----------
function MarkdownLite({ source }: { source: string }) {
  const blocks = React.useMemo(() => parseLite(source), [source]);
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
        if (b.type === "h3") return <h3 key={i}>{b.text}</h3>;
        if (b.type === "ul") {
          return (
            <ul key={i}>
              {b.items.map((it, j) => (
                <li key={j}>{renderInline(it)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i}>{renderInline(b.text ?? "")}</p>
        );
      })}
    </>
  );
}

type Block =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul"; items: string[] };

function parseLite(src: string): Block[] {
  const lines = src.split("\n");
  const out: Block[] = [];
  let para: string[] = [];
  let list: string[] = [];

  const flushPara = () => {
    if (para.length) {
      out.push({ type: "p", text: para.join(" ") });
      para = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      out.push({ type: "ul", items: list });
      list = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushPara();
      flushList();
      continue;
    }
    if (line.startsWith("### ")) {
      flushPara();
      flushList();
      out.push({ type: "h3", text: line.slice(4) });
      continue;
    }
    if (line.startsWith("## ")) {
      flushPara();
      flushList();
      out.push({ type: "h2", text: line.slice(3) });
      continue;
    }
    if (line.startsWith("- ")) {
      flushPara();
      list.push(line.slice(2));
      continue;
    }
    flushList();
    para.push(line);
  }
  flushPara();
  flushList();
  return out;
}

function renderInline(s: string): React.ReactNode {
  // Bold, italic, inline code — very lightweight
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = regex.exec(s))) {
    if (m.index > last) parts.push(s.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) {
      parts.push(<strong key={key++}>{tok.slice(2, -2)}</strong>);
    } else if (tok.startsWith("`")) {
      parts.push(<code key={key++}>{tok.slice(1, -1)}</code>);
    } else {
      parts.push(<em key={key++}>{tok.slice(1, -1)}</em>);
    }
    last = regex.lastIndex;
  }
  if (last < s.length) parts.push(s.slice(last));
  return parts;
}
