import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/modules/cores/i18n/src/config/routing";
import { routing } from "@/modules/cores/i18n/src/config/routing";
import { buildMetadata } from "@/modules/cores/site/src/services/page-metadata";
import { shareImageFor } from "@/modules/features/blog/src/services/share-image";
import { SITE_URL } from "@/modules/cores/site/src/config/site";
import { Badge, CompanyLogo, VerifiedMark } from "@/modules/shared/ui/src/components";
import { companies, companyKind, companyPath, getCompany, localize, STARTUP_INDUSTRIES, type Company } from "@/data/companies";
import { founderRoleAt, getFoundersByCompany } from "@/data/founders";
import { FounderAvatar } from "@/modules/features/founders/src";
import { listPosts } from "@/modules/features/blog/src/services/markdown";
import { toTelHref } from "@/lib/phone";
import { withClusterUtm } from "@/lib/utm";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    companies.filter((company) => companyKind(company) === "startup").flatMap((company) => {
      const slugs = company.previousSlug ? [company.slug, company.previousSlug] : [company.slug];
      return slugs.map((slug) => ({ locale, slug }));
    }),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const company = getCompany(slug);
  if (!company) return {};

  return buildMetadata({
    locale,
    route: companyPath(company),
    title: company.name,
    description: company.solution
      ? localize(company.solution, locale)
      : `${company.name} · ${SITE_URL}`,
    images: company.logo ? [shareImageFor(company.logo, company.name)] : undefined,
  });
}

type ContactKey = "website" | "demo" | "email" | "phone";

export async function CompanyDetail({
  company,
  locale,
  formerUrl,
}: {
  company: Company;
  locale: string;
  formerUrl: boolean;
}) {
  const t = await getTranslations({ locale, namespace: "Companies" });

  const industries = (company.industries ?? []).map((id) =>
    localize(STARTUP_INDUSTRIES[id], locale),
  );
  const isPending = !company.verified;

  const contactEntries: {
    key: ContactKey;
    value?: string;
    href: string;
    external: boolean;
  }[] = [
    {
      key: "website",
      value: company.contact?.website,
      href: company.contact?.website
        ? withClusterUtm(company.contact.website, company.slug)
        : "",
      external: true,
    },
    {
      key: "demo",
      value: company.contact?.demo,
      href: company.contact?.demo
        ? withClusterUtm(company.contact.demo, `${company.slug}-demo`)
        : "",
      external: true,
    },
    {
      key: "email",
      value: company.contact?.email,
      href: company.contact?.email ? `mailto:${company.contact.email}` : "",
      external: false,
    },
    {
      key: "phone",
      value: company.contact?.phone,
      href: company.contact?.phone ? `tel:${toTelHref(company.contact.phone)}` : "",
      external: false,
    },
  ];

  const person = company.contact?.person;
  const companyFounders = getFoundersByCompany(company.slug);
  const hasLinks = contactEntries.some((entry) => entry.value);
  const notes = listPosts(locale).filter((post) =>
    post.companies?.some((id) => id === company.slug || id === company.previousSlug),
  );

  return (
    <article className="container-site py-16 lg:py-24">
      <Link href={companyKind(company) === "apoyo" ? "/apoyo" : "/empresas"} className="text-small text-link">
        ← {t("backToList")}
      </Link>

      {formerUrl && (
        <div className="mt-8 flex flex-col gap-3 rounded-md border border-line bg-surface-subtle px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body text-ink">{t("formerNotice")}</p>
          <Link href={companyPath(company)} className="btn btn-primary shrink-0">
            {t("formerNoticeLink")}
          </Link>
        </div>
      )}

      <header className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
        <CompanyLogo name={company.name} logo={company.logo} className="h-20 w-40" dark={company.logoDark} ink={company.logoInk} />
        <div>
          <h1 className="text-h1 font-display text-ink">
            {company.name}{" "}
            <VerifiedMark verified={company.verified} className="inline-block size-6 align-[-0.15em]" />
          </h1>
          <ul aria-label={t("detail.industry")} className="mt-4 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <li key={industry}>
                <Badge>{industry}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {!company.solution && company.shortDescription && (
        <p className="mt-8 max-w-2xl text-body text-ink-secondary">
          {localize(company.shortDescription, locale)}
        </p>
      )}

      {isPending && (
        <p className="card mt-10 p-6 text-body text-ink-secondary">{t("pendingNote")}</p>
      )}

      <dl className="mt-12 grid gap-6 md:grid-cols-2">
        {(
          [
            { key: "problem", value: company.problem },
            { key: "solution", value: company.solution },
          ] as const
        )
          .filter(({ value }) => value || !company.verified)
          .map(({ key, value }) => (
          <div key={key} className="card p-6">
            <dt className="text-micro uppercase tracking-wider text-ink-muted">
              {t(`detail.${key}`)}
            </dt>
            <dd className="mt-3 text-body text-ink">
              {value ? localize(value, locale) : t("pending")}
            </dd>
          </div>
        ))}
      </dl>

      {company.catalog && company.catalog.length > 0 && (
        <section className="card mt-6 p-6">
          <h2 className="text-micro uppercase tracking-wider text-ink-muted">
            {t("detail.catalog")}
          </h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {company.catalog.map((item) => {
              const name = localize(item.name, locale);
              return (
                <div
                  key={name}
                  className="flex flex-col gap-3 rounded-md border border-line bg-surface p-4"
                >
                  {item.image && (
                    <div
                      className="bg-elevated overflow-hidden rounded-sm border border-line"
                      style={{ aspectRatio: "1" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={name}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <dt className="text-body font-semibold text-ink">{name}</dt>
                    {item.description && (
                      <dd className="mt-1 text-small text-ink-secondary">
                        {localize(item.description, locale)}
                      </dd>
                    )}
                  </div>
                </div>
              );
            })}
          </dl>
        </section>
      )}

      <section className="card mt-6 p-6">
        <h2 className="text-micro uppercase tracking-wider text-ink-muted">
          {t("detail.contact")}
        </h2>
        {companyFounders.length > 0 ? (
          <ul className="mt-4 grid gap-4">
            {companyFounders.map((item) => (
              <li key={item.slug}>
                <Link href={`/fundadores/${item.slug}`} className="group flex items-start gap-3">
                  <FounderAvatar name={item.name} photo={item.photo} className="size-12 text-small" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-body font-display text-ink">
                      <span className="group-hover:text-brand">{item.name}</span>{" "}
                      <VerifiedMark verified={item.verified} className="inline-block size-4 align-[-0.15em]" />
                    </span>
                    {founderRoleAt(item, company.slug) && (
                      <span className="block text-small text-ink-secondary">
                        {founderRoleAt(item, company.slug)}
                      </span>
                    )}
                    {item.companySlug === company.slug && item.bio && (
                      <span className="mt-1 block text-small text-ink-secondary">
                        {localize(item.bio, locale)}
                      </span>
                    )}
                  </span>
                  <ChevronRight size={16} strokeWidth={2} aria-hidden="true" className="shrink-0 text-ink-muted transition group-hover:text-brand" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <>
            {person && <p className="mt-4 text-h4 font-display text-ink">{person}</p>}
            {company.contact?.role && (
              <p className="text-small text-ink-muted">{company.contact.role}</p>
            )}
          </>
        )}
        {hasLinks ? (
          <dl className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-14 sm:gap-y-4">
            {contactEntries.map(({ key, value, href, external }) =>
              value ? (
                <div key={key} className="flex flex-col gap-0.5">
                  <dt className="text-small text-ink-muted">{t(`detail.${key}`)}</dt>
                  <dd>
                    <a
                      href={href}
                      className="text-link underline underline-offset-4"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
                    >
                      {value}
                    </a>
                  </dd>
                </div>
              ) : null,
            )}
          </dl>
        ) : (
          <p className="mt-4 text-small text-ink-muted">{t("pending")}</p>
        )}
      </section>

      {notes.length > 0 && (
        <section className="mt-6">
          <h2 className="text-micro uppercase tracking-wider text-ink-muted">
            {t("detail.community")}
          </h2>
          <ul className="mt-4 grid gap-4">
            {notes.map((note) => (
              <li key={note.slug}>
                <Link
                  href={`/blog/${note.slug}`}
                  className="card group grid overflow-hidden transition hover:border-accent sm:grid-cols-[18rem_1fr]"
                >
                  {note.image && (
                    <span className="bg-elevated relative block aspect-[16/9] sm:aspect-auto sm:h-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={note.image.src}
                        alt={note.image.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-[center_62%] sm:absolute sm:inset-0"
                      />
                    </span>
                  )}
                  <span className="flex flex-col gap-2 p-5">
                    <time dateTime={note.date} className="text-micro text-ink-muted">
                      {new Date(note.date).toLocaleDateString(locale, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        timeZone: "UTC",
                      })}
                    </time>
                    <span className="text-h4 font-display text-ink group-hover:text-brand">
                      {note.title}
                    </span>
                    <span className="text-small text-ink-secondary">{note.excerpt}</span>
                    <span className="text-small mt-auto text-link">{t("detail.readNote")} →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default async function CompanyDetailPage({
  params,
}: PageProps<"/[locale]/empresas/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const company = getCompany(slug);
  if (!company || companyKind(company) === "apoyo") notFound();

  return <CompanyDetail company={company} locale={locale} formerUrl={slug === company.previousSlug} />;
}
