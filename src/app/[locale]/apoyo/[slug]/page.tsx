import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/modules/cores/i18n/src/config/routing";
import { buildMetadata } from "@/modules/cores/site/src/services/page-metadata";
import { shareImageFor } from "@/modules/features/blog/src/services/share-image";
import { SITE_URL } from "@/modules/cores/site/src/config/site";
import { companies, companyKind, companyPath, getCompany, localize } from "@/data/companies";
import { CompanyDetail } from "../../empresas/[slug]/page";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    companies
      .filter((company) => companyKind(company) === "apoyo")
      .map((company) => ({ locale, slug: company.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const company = getCompany(slug);
  if (!company || companyKind(company) !== "apoyo") return {};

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

export default async function ApoyoDetailPage({
  params,
}: PageProps<"/[locale]/apoyo/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const company = getCompany(slug);
  if (!company || companyKind(company) !== "apoyo") notFound();

  return <CompanyDetail company={company} locale={locale} formerUrl={false} />;
}
