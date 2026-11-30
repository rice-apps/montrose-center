
"use client";

import { useState } from "react";
import ResourceTable, { type Resource } from "@/components/ResourceTable";
import ResourceCard from "@/components/ResourceCard";

// Assumption: Use fictional resources until the catalog API is ready.
const sampleResources: Resource[] = [
  {
    service_id: "1",
    name: "Counseling Services",
    program_name: "Counseling / Mental Health",
    resource_type: "internal",
    description: "Provides counseling and mental health support.",
    target_population: "Adults and young adults",
    referral_instruction: "Contact the program for referral information.",
    keywords: ["counseling", "mental health", "support"],
    is_active: true,
  },
  {
    service_id: "2",
    name: "Housing Assistance",
    program_name: "Housing / Stability",
    resource_type: "external",
    description: "Helps individuals and families find housing resources.",
    target_population: "Individuals and families",
    referral_instruction: "Contact the housing program.",
    keywords: ["housing", "stability", "assistance"],
    is_active: true,
  },
  {
    service_id: "3",
    name: "Community Support",
    program_name: "Community / Groups",
    resource_type: "internal",
    description: "Connects community members with support groups.",
    target_population: "Community members",
    referral_instruction: "Contact the program for available sessions.",
    keywords: ["community", "groups", "support"],
    is_active: true,
  },
];

// Assumption: Display up to six resources per page.
const pageSize = 6;

export default function ServicesPage() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [page, setPage] = useState(1);
  const [openFilter, setOpenFilter] = useState<string | null>(null);
  const [sortAscending, setSortAscending] = useState(true);

  const filteredResources = sampleResources
    .filter((resource) => {
      const searchText = search.toLowerCase().trim();

      return (
        resource.name.toLowerCase().includes(searchText) ||
        (resource.program_name ?? "").toLowerCase().includes(searchText) ||
        (resource.description ?? "").toLowerCase().includes(searchText) ||
        (resource.target_population ?? "").toLowerCase().includes(searchText) ||
        (resource.keywords ?? []).some((keyword) =>
          keyword.toLowerCase().includes(searchText)
        )
      );
    })
    .sort((a, b) => {
      const nameA = a.program_name ?? a.name;
      const nameB = b.program_name ?? b.name;

      return sortAscending
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredResources.length / pageSize)
  );

  const startIndex = (page - 1) * pageSize;
  const visibleResources = filteredResources.slice(
    startIndex,
    startIndex + pageSize
  );

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  function toggleFilter(filter: string) {
    setOpenFilter(openFilter === filter ? null : filter);
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      {/* Page heading */}
      <h1 className="mb-12 text-4xl font-normal md:text-5xl">
        Find a resource.
      </h1>

      {/* Search and filters */}
      <div className="mb-7 grid grid-cols-1 gap-3 md:grid-cols-5">
        <input
          type="text"
          aria-label="Search resources"
          placeholder="SEARCH"
          value={search}
          onChange={(event) => handleSearch(event.target.value)}
          className="w-full border border-neutral-400 bg-white px-4 py-3 text-sm outline-none focus:border-neutral-900 md:col-span-2"
        />

        {["Tags", "Eligibility", "Status"].map((filter) => (
          <div key={filter} className="relative">
            <button
              type="button"
              onClick={() => toggleFilter(filter)}
              aria-expanded={openFilter === filter}
              className="flex h-full min-h-12 w-full items-center justify-between border border-neutral-300 bg-white px-4 py-3 text-left text-sm"
            >
              <span>{filter}</span>
              <span aria-hidden="true">⌄</span>
            </button>

            {openFilter === filter && (
              <div className="absolute top-full left-0 z-10 w-full border border-neutral-300 bg-white p-4 text-sm text-neutral-500 shadow-sm">
                {/* Assumption: Filter options will be provided later. */}
                Options coming soon
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Resource toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-300 pb-4">
        <h2 className="text-xs font-semibold uppercase">
          All Resources
        </h2>

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => setView("grid")}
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
            onClick={() => setView("table")}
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
            onClick={() => setSortAscending(!sortAscending)}
            className="text-xs uppercase text-neutral-500 hover:text-neutral-900"
          >
            Sort: Name {sortAscending ? "A–Z" : "Z–A"}
          </button>
        </div>
      </div>

      {/* Grid View or Table View */}
      {view === "grid" ? (
        visibleResources.length === 0 ? (
          <p className="py-6 text-sm text-neutral-500">
            No services found.
          </p>
        ) : (
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleResources.map((resource, index) => (
              <ResourceCard
                key={resource.service_id}
                resource={resource}
                number={startIndex + index + 1}
              />
            ))}
          </div>
        )
      ) : (
        <div className="overflow-x-auto">
          <ResourceTable resources={visibleResources} />
        </div>
      )}

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="border border-neutral-300 px-4 py-2 text-sm disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm">
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="border border-neutral-300 px-4 py-2 text-sm disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </main>
  );
}
