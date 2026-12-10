import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/modules/cores/i18n/src/config/routing";
import { HomePageJsonLd } from "@/modules/cores/site/src/components/site-json-ld";
import { buildMetadata } from "@/modules/cores/site/src/services/page-metadata";
import { latestPosts } from "@/modules/features/blog/src/services/markdown";
import { About } from "@/modules/features/pages/src/sections/home/about";
import { Activity, type ActivityPlace, type ActivityTotal } from "@/modules/features/pages/src/sections/home/activity";
import { AlliesMarquee } from "@/modules/features/pages/src/sections/home/allies-marquee";
import { ClosingCta } from "@/modules/features/pages/src/sections/home/closing-cta";
import { CompaniesStrip } from "@/modules/features/pages/src/sections/home/companies-strip";
import { Hero, heroPreload } from "@/modules/features/pages/src/sections/home/hero";
import { Stories } from "@/modules/features/pages/src/sections/home/stories";
import { RegisterStartupCta } from "@/modules/features/pages/src/sections/shared/register-startup-cta";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  return buildMetadata({
    locale,
    route: "/",
    title: t("metaTitle"),
    description: t("metaDescription"),
    keywords:
      locale === "en"
        ? [
            "startups in Puebla",
            "Puebla startups",
            "startup cluster",
            "innovation cluster Puebla",
            "Cluster Startups",
          ]
        : [
            "startups en Puebla",
            "Puebla startups",
            "clúster de startups",
            "cluster startups",
            "innovación en Puebla",
            "clúster de innovación",
          ],
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Home" });
  const register = await getTranslations({ locale, namespace: "RegisterStartup" });

  const posts = latestPosts(locale);

  return (
    <>
      <HomePageJsonLd locale={locale} title={t("metaTitle")} description={t("metaDescription")} />
      {heroPreload ? (
        <link
          rel="preload"
          as="image"
          href={heroPreload.href}
          imageSrcSet={heroPreload.imageSrcSet}
          imageSizes={heroPreload.imageSizes}
          fetchPriority="high"
        />
      ) : null}
      <Hero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
        primaryCta={t("hero.primaryCta")}
      />
      <AlliesMarquee
        label={t("allies.label")}
        logos={[
          {
            logos: [
              { src: "/aliados/logo-estado.svg", alt: t("allies.estado"), frame: "h-12 w-auto sm:h-14" },
              { src: "/aliados/logo-sedetra.png", alt: t("allies.sedetra"), frame: "h-10 w-auto sm:h-11" },
              { src: "/aliados/logo-cinco-de-mayo.png", alt: t("allies.cincoDeMayo"), frame: "h-12 w-auto sm:h-14" },
              { src: "/aliados/logo-secihti.png", alt: t("allies.secihti"), frame: "h-14 w-auto sm:h-16" },
            ],
          },
          {
            logos: [
              { src: "/aliados/logo-buap.png", alt: t("allies.buap"), frame: "h-10 w-auto sm:h-12" },
              { src: "/aliados/logo-ditco-buap.png", alt: t("allies.ditco"), frame: "h-9 w-auto sm:h-10" },
              { src: "/aliados/logo-incubadora-buap.png", alt: t("allies.incubadora"), frame: "h-10 w-auto sm:h-12" },
            ],
          },
          {
            roomy: true,
            logos: [
              { src: "/aliados/logo-cluster-agro.png", alt: t("allies.agro"), frame: "h-20 w-auto sm:h-24" },
              { src: "/aliados/logo-cluster-plasticos.png", alt: t("allies.plasticos"), frame: "h-16 w-auto sm:h-20" },
              { src: "/aliados/logo-cluster-energetico.png", alt: t("allies.energetico"), frame: "h-12 w-auto max-w-48 sm:h-14" },
            ],
          },
          { src: "/aliados/logo-ammje.png", alt: t("allies.ammje"), frame: "h-12 w-auto sm:h-14" },
          {
            roomy: true,
            logos: [
              { src: "/aliados/logo-jumbo.png", alt: t("allies.jumbo"), frame: "h-20 w-auto sm:h-24" },
              { src: "/aliados/logo-inwow.png", alt: t("allies.inwow"), frame: "h-12 w-auto sm:h-14" },
            ],
          },
        ]}
      />
      <Activity
        eyebrow={t("activity.eyebrow")}
        title={t("activity.title")}
        description={t("activity.description")}
        mapLabel={t("activity.mapLabel")}
        hint={t("activity.hint")}
        totals={t.raw("activity.totals") as ActivityTotal[]}
        places={t.raw("activity.places") as ActivityPlace[]}
      />
      <Stories
        eyebrow={t("stories.eyebrow")}
        title={t("stories.title")}
        readLabel={t("stories.readLabel")}
        locale={locale}
        posts={posts}
      />
      <CompaniesStrip
        eyebrow={t("companies.eyebrow")}
        title={t("companies.title")}
        description={t("companies.description")}
        linkLabel={t("companies.linkLabel")}
      />
      <RegisterStartupCta
        title={register("title")}
        description={register("description")}
        label={register("label")}
      />
      <About
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        description={t("about.description")}
        diagramLabel={t("about.imageAlt")}
        government={t("about.government")}
        academia={t("about.academia")}
        industry={t("about.industry")}
        linkLabel={t("about.linkLabel")}
      />
      <ClosingCta
        title={t("closing.title")}
        description={t("closing.description")}
        cta={t("closing.cta")}
        href="/contacto"
      />
    </>
  );
}
