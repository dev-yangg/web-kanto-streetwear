import React from "react";
import { cn } from "../lib/tw-merge-config";
import ProductSkeleton from "../components/ProductSkeleton";

const metadata = {
  pageTitle: "Collections",
  description:
    "Browse the full Kanto streetwear lineup: every piece from every collection, with stock status on each item.",
};

const filterOptions = [
  { value: "all", label: "All" },
  { value: "available", label: "Available" },
  { value: "sold-out", label: "Sold out" },
] as const;

export default function Collections() {
  const activeFilter = "all"; // temporary just for visualization, replace with real state later
  return (
    <main>
      <div className="min-h-dvh">
        <header className="content-boundary pb-4">
          <h1 className="page-title">{metadata.pageTitle}</h1>
        </header>

        <div className="sticky top-app-header-height -translate-y-px z-10">
          <div className="relative before:absolute after:absolute before:horizontal-line-size after:horizontal-line-size before:bg-current/55 after:bg-current/55 before:top-0 after:bottom-0 before:left-0 after:right-0">
            <div className="content-boundary bg-background flex gap-8 justify-end py-2">
              <nav aria-label="Filter Products" className="py-2 self-center">
                <ul className="flex items-center gap-x-3">
                  {filterOptions.map(({ value, label }) => (
                    <li key={value}>
                      <a
                        href=""
                        aria-current={
                          value === activeFilter ? "true" : undefined
                        }
                        className="text-current/30 hover:text-current/55 transition-colors duration-100 ease-in aria-current:text-current relative before:">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div aria-hidden="true" className="w-2 py-2 relative">
                <div className="absolute -translate-x-1/2 left-1/2 inset-y-0 bg-current/55 w-px"></div>
              </div>

              <div className="self-center">
                <label htmlFor="sort">Sort: </label>
                <select name="sort" id="sort">
                  <option value="latest" defaultChecked>
                    Latest
                  </option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <section className="content-boundary grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 pb-12">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </section>
      </div>
    </main>
  );
}
