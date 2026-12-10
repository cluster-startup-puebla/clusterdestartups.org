import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/modules/cores/i18n/src/config/routing";
import { buildMetadata } from "@/modules/cores/site/src/services/page-metadata";
import { NodeField } from "@/modules/shared/ui/src/components";
import { CompanyDirectory } from "@/modules/features/companies/src";
import { companiesByKind } from "@/data/companies";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Apoyo" });
  return buildMetadata({
    locale,
    route: "/apoyo",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ApoyoPage({ params }: PageProps<"/[locale]/apoyo">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const listed = companiesByKind("apoyo");
  const t = await getTranslations({ locale, namespace: "Apoyo" });
  const companies = await getTranslations({ locale, namespace: "Companies" });

  const labels = {
    search: companies("filter.search"),
    batch: companies("filter.batch"),
    industry: companies("filter.industry"),
    region: companies("filter.region"),
    clear: companies("filter.clear"),
    filters: companies("filter.filters"),
    viewDetail: companies("viewDetail"),
    noResults: companies("filter.noResults"),
  };

  return (
    <section className="relative isolate overflow-hidden pt-16 lg:pt-24 -mb-24">
      <NodeField variant="sparse" />
      <div className="container-site pb-16 lg:pb-24">
        <header className="max-w-2xl">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className="text-h1 font-display text-ink">{t("title")}</h1>
            <p className="text-small text-ink-muted">{t("count", { count: listed.length })}</p>
          </div>
          <p className="text-body-lg mt-4 text-ink-secondary">{t("subtitle")}</p>
        </header>

        <div className="mt-12">
          <Suspense>
            <CompanyDirectory companies={listed} locale={locale} labels={labels} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
