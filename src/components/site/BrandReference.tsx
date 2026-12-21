import SectionHeading from "./SectionHeading";
import {
  brandReferenceGroups,
  brandReferences,
  type BrandReference,
} from "@/content/brandReferences";

/**
 * Homepage ecosystem section: clients, products and technology platforms.
 * Each group states its relationship accurately. Presentation stays a quiet
 * list, not a gallery or logo wall.
 */
function Brand({ brand }: { brand: BrandReference }) {
  return (
    <a
      href={brand.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tunnels-red"
    >
      {brand.logo ? (
        <img
          src={brand.logo.src}
          alt={`${brand.name} logo`}
          width={brand.logo.width}
          height={brand.logo.height}
          loading="lazy"
          decoding="async"
          style={{ height: `${brand.logoHeight ?? 32}px` }}
          className={`w-auto max-w-[220px] object-contain${
            brand.logoBlend === "multiply" ? " mix-blend-multiply" : ""
          }`}
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center border border-line font-display text-[15px] leading-none tracking-[0.04em] text-graphite"
          >
            {brand.initial ?? brand.name.charAt(0)}
          </span>
          <span className="sr-only">{brand.name}</span>
        </>
      )}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function BrandReference() {
  return (
    <section className="border-y border-line bg-paper py-16 md:py-24">
      <div className="shell">
        <SectionHeading
          label="Technology ecosystem"
          title="Clients, products and technology."
          copy="Three distinct relationships, stated accurately: verified client engagements, products we engineer, and the technology platforms we use in our engineering work."
        />

        <div className="mt-12 space-y-12">
          {brandReferenceGroups.map((group) => {
            const items = brandReferences.filter((brand) => brand.group === group.id);
            if (items.length === 0) return null;
            return (
              <div key={group.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-ink pt-5">
                  <h3 className="font-display text-xl tracking-[-0.015em]">{group.title}</h3>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-tunnels-red">
                    {group.label}
                  </p>
                </div>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-grey">{group.note}</p>

                <ul className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-7 md:gap-x-16 md:gap-y-9 lg:grid lg:grid-cols-4 lg:justify-items-start lg:gap-x-6 lg:gap-y-8">
                  {items.map((brand) => (
                    <li key={brand.name} className="flex flex-col gap-1.5">
                      <Brand brand={brand} />
                      <span className="max-w-[220px] text-[11px] leading-snug text-grey">
                        {brand.relationship}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
