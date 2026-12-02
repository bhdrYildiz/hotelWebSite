'use client';

import Link from 'next/link';
import Image from 'next/image';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  title: string;
  subtitle: string;
  backgroundImage: string;
  breadcrumbs: BreadcrumbItem[];
  hideCurrentPageOnMobile?: boolean;
};

export default function PageHero({
  title,
  subtitle,
  backgroundImage,
  breadcrumbs,
  hideCurrentPageOnMobile = false,
}: PageHeroProps) {
  const lastIndex = Math.max(0, breadcrumbs.length - 1);

  return (
    <div className="relative h-[475px] flex items-end justify-center">
      <Image
        src={backgroundImage}
        alt={title}
        fill
        priority
        data-critical-image
        className="object-cover object-center"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 text-center text-white mb-24">
        <h1 className="text-2xl md:text-5xl mb-4 tracking-wider">{title}</h1>
        <p className="text-sm md:text-base tracking-widest text-gray-100">
          {subtitle}
        </p>

        <nav
          className="mt-32 flex justify-center gap-2 text-sm tracking-wider"
          aria-label="Breadcrumb"
        >
          {breadcrumbs.map((item, idx) => {
            const isLast = idx === lastIndex;
            const hideCurrentPage = hideCurrentPageOnMobile && isLast;
            const hideSeparator = hideCurrentPageOnMobile && idx === lastIndex - 1;
            const content =
              item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-secondary transition-colors hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              );

            return (
              <span
                key={`${item.label}-${idx}`}
                className={`inline-flex gap-2 ${hideCurrentPage ? "page-hero__mobile-hidden-current" : ""}`}
                aria-current={isLast ? "page" : undefined}
              >
                {content}
                {!isLast ? (
                  <span
                    className={hideSeparator ? "page-hero__mobile-hidden-separator" : ""}
                    aria-hidden="true"
                  >
                    •
                  </span>
                ) : null}
              </span>
            );
          })}
        </nav>
      </div>
    </div>
  );
}