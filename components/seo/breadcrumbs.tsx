import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Visible breadcrumb trail; pair it with breadcrumbNode() JSON-LD. crumbs: [name, path][]. */
export function Breadcrumbs({ crumbs }: { crumbs: [string, string][] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex justify-center">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink/55">
        {crumbs.map(([name, href], i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={href} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="font-medium text-deep">
                  {name}
                </span>
              ) : (
                <>
                  <Link href={href} className="transition-colors hover:text-wine">
                    {name}
                  </Link>
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
