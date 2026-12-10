import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, routing } from "@/modules/cores/i18n/src/config/routing";
import { getFounder } from "@/data/founders";
import { getPost, getPostSlugs, listPosts, CATEGORIES } from "@/modules/features/blog/src/services/markdown";
import { RelatedNotes } from "@/modules/features/blog/src/components/related-notes";
import { LinkedCompanies } from "@/modules/features/blog/src/components/linked-companies";
import { companyPath, getCompany, localize } from "@/data/companies";
import { ORGANIZATION_ID, SITE_URL, WEBSITE_ID } from "@/modules/cores/site/src/config/site";
import { RegisterStartupCta } from "@/modules/features/pages/src/sections/shared/register-startup-cta";
import { shareImageFor } from "@/modules/features/blog/src/services/share-image";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getPostSlugs(locale).map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug, locale);
  if (!post) return {};

  const url = `${SITE_URL}/${locale}/blog/${slug}/`;
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `${SITE_URL}/${l}/blog/${slug}/`]),
  );
  const image = shareImageFor(post.image?.src, post.image?.alt ?? post.title);

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author }],
    keywords: post.tags,
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: post.author,
      tags: post.tags,
      images: [image],
      siteName: "Clúster de Startups e Innovación (CSI)",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image.url],
    },
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": `${SITE_URL}/es/blog/${slug}/` },
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/[locale]/blog/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getPost(slug, locale);
  if (!post) notFound();
  const t = await getTranslations({ locale, namespace: "Blog" });
  const register = await getTranslations({ locale, namespace: "RegisterStartup" });
  const relatedPosts = listPosts(locale).map(({ contentHtml, ...meta }) => {
    void contentHtml;
    return meta;
  });

  const linkedCompanies = (post.companies ?? [])
    .map((companySlug) => getCompany(companySlug))
    .filter((company) => company !== undefined)
    .map((company) => ({
      slug: company.slug,
      name: company.name,
      description: company.shortDescription
        ? localize(company.shortDescription, locale)
        : undefined,
      logo: company.logo,
      logoDark: company.logoDark,
      logoInk: company.logoInk,
      verified: company.verified,
      href: companyPath(company),
    }));

  const isPress = post.category === CATEGORIES.press;
  const isColumn = post.category === CATEGORIES.column;
  const columnists = (post.founders ?? []).flatMap((id) => {
    const founder = getFounder(id);
    return founder ? [founder] : [];
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": isPress ? "NewsArticle" : "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author:
      columnists.length > 0
        ? columnists.map((founder) => ({
            "@type": "Person",
            name: columnists.length === 1 ? post.author : founder.name,
            url: `${SITE_URL}/${locale}/fundadores/${founder.slug}/`,
          }))
        : {
            "@type": "Organization",
            name: "Clúster de Startups e Innovación (CSI) A.C.",
            url: `${SITE_URL}/es/`,
          },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: `${SITE_URL}/${locale}/blog/${slug}/`,
    isPartOf: { "@id": WEBSITE_ID },
    image: [post.image, ...(post.images ?? [])]
      .filter((item): item is NonNullable<typeof item> => Boolean(item?.src))
      .map((item) => `${SITE_URL}${item.src}`),
    articleSection: post.category,
    url: `${SITE_URL}/${locale}/blog/${slug}/`,
    keywords: post.tags.join(", "),
    inLanguage: locale === "en" ? "en" : "es-MX",
    ...(linkedCompanies.length > 0
      ? {
          mentions: linkedCompanies.map((company) => ({
            "@type": "Organization",
            name: company.name,
            url: `${SITE_URL}/${locale}${company.href}/`,
          })),
        }
      : {}),
  };

  return (
    <>
    <div className="container-site py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl">
        <nav>
          <a href={`/${locale}/blog`} className="text-small text-link">
            {t("backToBlog")}
          </a>
        </nav>

        <header className="mt-8">
          <div className="flex items-center gap-3">
            <time dateTime={post.date} className="text-micro text-ink-muted">
              {new Date(post.date).toLocaleDateString(locale, {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })}
            </time>
            {isPress && <span className="badge-brand">{t("categoryPress")}</span>}
            {isColumn && <span className="badge-brand">{t("categoryColumn")}</span>}
          </div>
          <h1 className="text-h1 mt-2 font-display">{post.title}</h1>
          <p className="text-body-lg mt-4 text-ink-secondary">{post.excerpt}</p>
          <p className="mt-6 flex flex-col items-start gap-1 text-small text-ink-muted md:flex-row md:items-center md:gap-3">
            {columnists.length > 0 ? (
              <span>
                {columnists.map((founder, index) => (
                  <span key={founder.slug}>
                    {index > 0 ? ", " : null}
                    <Link href={`/fundadores/${founder.slug}`} className="text-link">
                      {columnists.length === 1 ? post.author : founder.name}
                    </Link>
                  </span>
                ))}
              </span>
            ) : (
              <span>{post.author}</span>
            )}
            <span aria-hidden="true" className="hidden md:inline">
              ·
            </span>
            <span>{t("readingTime", { minutes: post.readingMinutes })}</span>
          </p>
        </header>

        {post.image && (
          <div className="bg-elevated mt-10 overflow-hidden rounded-lg">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={1600}
              height={900}
              className="h-auto w-full"
              style={{ aspectRatio: "auto" }}
              priority
            />
          </div>
        )}

        <div
          className="article-body mt-12"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        <LinkedCompanies
          companies={linkedCompanies}
          label={t("clusterCompany")}
          viewLabel={t("viewCompany")}
        />
      </article>

      <RelatedNotes posts={relatedPosts} currentSlug={slug} />
    </div>
      <RegisterStartupCta
        title={register("title")}
        description={register("description")}
        label={register("label")}
      />
    </>
  );
}
