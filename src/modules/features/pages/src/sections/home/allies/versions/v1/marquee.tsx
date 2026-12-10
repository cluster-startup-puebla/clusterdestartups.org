import { isCluster, type AlliesProps, type AllyLogo } from "../../types";

const COPIES = 4;
const DEFAULT_FRAME = "h-12 w-auto sm:h-14";

function AllyImage({ logo, hidden }: { logo: AllyLogo; hidden: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo.src}
      alt={hidden ? "" : logo.alt}
      loading="lazy"
      decoding="async"
      className={`object-contain ${logo.frame ?? DEFAULT_FRAME}`}
    />
  );
}

function AllyGroup({ logos, copy }: { logos: AlliesProps["logos"]; copy: number }) {
  const hidden = copy > 0;

  return (
    <ul aria-hidden={hidden || undefined} className="allies-group">
      {logos.map((item) =>
        isCluster(item) ? (
          <li
            key={item.logos.map((logo) => logo.src).join("|")}
            className={`${item.roomy ? "allies-family" : "allies-cluster"} shrink-0`}
          >
            {item.logos.map((logo) => (
              <AllyImage key={logo.src} logo={logo} hidden={hidden} />
            ))}
          </li>
        ) : (
          <li key={item.src} className="flex shrink-0 items-center">
            <AllyImage logo={item} hidden={hidden} />
          </li>
        ),
      )}
    </ul>
  );
}

/** v1. The row repeats and slides. Groups keep their own air. */
export function AlliesV1({ label, logos }: AlliesProps) {
  return (
    <section aria-label={label} className="allies-band overflow-hidden py-8">
      <p className="text-center text-micro uppercase tracking-wider text-ink-secondary dark:text-navy">
        {label}
      </p>
      <div className="allies-marquee mt-5">
        <div className="allies-track">
          {Array.from({ length: COPIES }, (_, copy) => (
            <AllyGroup key={copy} logos={logos} copy={copy} />
          ))}
        </div>
      </div>
    </section>
  );
}
