"use client";

import Link from "next/link";
import ResourceTable from "@/components/ResourceTable";
import ResourceCard from "@/components/ResourceCard";
import type { Resource } from "@/lib/catalog";

export type CatalogView = "grid" | "table";

type CatalogPageProps = {
  resources: Resource[];
  search: string;
  onSearch: (value: string) => void;
  view: CatalogView;
  onViewChange: (view: CatalogView) => void;
  sortAscending: boolean;
  onSortChange: () => void;
  page: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  loading: boolean;
  error: string | null;
};

export function CatalogPage({
  resources, search, onSearch, view, onViewChange, sortAscending, onSortChange,
  page, pageSize, totalPages, onPageChange, loading, error,
}: CatalogPageProps) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <Link href="/" className="mb-6 inline-block text-sm underline">Back to chat</Link>
      {/* Page heading */}
      <h1 className="mb-12 text-4xl font-normal md:text-5xl">
        Find a resource.
      </h1>

      {/* Search */}
      <div className="mb-7">
        <input
          type="text"
          aria-label="Search resources"
          placeholder="SEARCH"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          className="w-full border border-neutral-400 bg-white px-4 py-3 text-sm outline-none focus:border-neutral-900"
        />

      </div>

      {/* Resource toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-300 pb-4">
        <h2 className="text-xs font-semibold uppercase">
          All Resources
        </h2>

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onViewChange("grid")}
            aria-pressed={view === "grid"}
            className={`text-xs uppercase ${
              view === "grid"
                ? "font-semibold text-neutral-900"
                : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            Grid View {view === "grid" ? "[Selected]" : ""}
          </button>

          <button
            type="button"
            onClick={() => onViewChange("table")}
            aria-pressed={view === "table"}
            className={`text-xs uppercase ${
              view === "table"
                ? "font-semibold text-neutral-900"
                : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            Table View {view === "table" ? "[Selected]" : ""}
          </button>

          <button
            type="button"
            onClick={() => onSortChange()}
            className="text-xs uppercase text-neutral-500 hover:text-neutral-900"
          >
            Sort: Name {sortAscending ? "A–Z" : "Z–A"}
          </button>
        </div>
      </div>

      {/* Grid View or Table View */}
      {loading ? (
        <p role="status" className="py-6 text-sm">Loading resources…</p>
      ) : error ? (
        <p role="alert" className="py-6 text-sm text-red-700">{error}</p>
      ) : view === "grid" ? (
        resources.length === 0 ? (
          <p className="py-6 text-sm text-neutral-500">
            No services found.
          </p>
        ) : (
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource, index) => (
              <ResourceCard
                key={resource.service_id}
                resource={resource}
                number={(page - 1) * pageSize + index + 1}
              />
            ))}
          </div>
        )
      ) : (
        <div className="overflow-x-auto">
          <ResourceTable resources={resources} />
        </div>
      )}

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          disabled={loading || !!error || page === 1}
          onClick={() => onPageChange(page - 1)}
          className="border border-neutral-300 px-4 py-2 text-sm disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm">
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          disabled={loading || !!error || page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className="border border-neutral-300 px-4 py-2 text-sm disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </main>
  );
}
