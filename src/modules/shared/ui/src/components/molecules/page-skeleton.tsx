interface PageSkeletonProps {
  /** cards: cuadricula con imagen; people: tarjetas verticales; rows: filas con avatar; article: nota. */
  variant?: "cards" | "people" | "rows" | "article";
  /** Cuantas tarjetas o filas dibujar. */
  count?: number;
  /** Proporcion de la imagen en las tarjetas (por defecto 16 / 9). */
  aspect?: string;
}

const bar = "block rounded-sm bg-surface-subtle";

function HeaderLines() {
  return (
    <div className="max-w-2xl">
      <span className={`${bar} h-3 w-32`} />
      <span className={`${bar} mt-4 h-10 w-3/4`} />
      <span className={`${bar} mt-4 h-4 w-full`} />
      <span className={`${bar} mt-2 h-4 w-2/3`} />
    </div>
  );
}

function CardLines() {
  return (
    <div className="flex flex-col gap-3 p-6">
      <span className={`${bar} h-3 w-24`} />
      <span className={`${bar} h-5 w-4/5`} />
      <span className={`${bar} h-4 w-full`} />
      <span className={`${bar} h-4 w-2/3`} />
    </div>
  );
}

export function PageSkeleton({ variant = "cards", count = 6, aspect = "16 / 9" }: PageSkeletonProps) {
  return (
    <div className="container-site py-16 lg:py-24" aria-hidden="true">
      <div className="animate-pulse">
        <HeaderLines />

        {variant === "cards" && (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} className="card overflow-hidden">
                <div className="bg-surface-subtle" style={{ aspectRatio: aspect }} />
                <CardLines />
              </div>
            ))}
          </div>
        )}

        {variant === "people" && (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} className="card overflow-hidden">
                <div className="bg-surface-subtle" style={{ aspectRatio: aspect }} />
                <CardLines />
              </div>
            ))}
          </div>
        )}

        {variant === "rows" && (
          <div className="mt-12 flex flex-col gap-4">
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} className="card flex items-center gap-4 p-4">
                <span className="size-12 shrink-0 rounded-full bg-surface-subtle" />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className={`${bar} h-4 w-1/3`} />
                  <span className={`${bar} h-3 w-2/3`} />
                </div>
              </div>
            ))}
          </div>
        )}

        {variant === "article" && (
          <div className="mx-auto mt-12 max-w-3xl">
            <span className={`${bar} h-4 w-40`} />
            <div className="mt-8 bg-surface-subtle" style={{ aspectRatio: "16 / 9" }} />
            <div className="mt-12 flex flex-col gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={`${bar} h-4 ${i % 3 === 2 ? "w-3/5" : "w-full"}`} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
