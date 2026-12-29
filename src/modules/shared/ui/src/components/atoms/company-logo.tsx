interface CompanyLogoProps {
  name: string;
  logo?: string;
  className?: string;
  dark?: boolean;
  /** Dark wordmark. In dark theme, invert the ink and keep the brand color. */
  ink?: boolean;
}

export function CompanyLogo({ name, logo, className = "size-14", dark = false, ink = false }: CompanyLogoProps) {
  if (logo) {
    const tone = dark ? "company-logo-dark" : ink ? "company-logo-ink" : "";

    return (
      <span className={`${className} ${tone} flex items-center justify-center rounded-md p-1.5`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt={name} loading="lazy" className="h-full w-full object-contain" />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${className} flex items-center justify-center rounded-full border border-line bg-[radial-gradient(circle_at_35%_30%,var(--brand-primary),var(--brand-secondary)_70%,transparent_100%)] text-xl font-bold text-on-brand`}
    >
      {name.charAt(0)}
    </span>
  );
}
