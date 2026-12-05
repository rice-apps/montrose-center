"use client";

import { useEffect, useState } from "react";
import { CatalogPage, type CatalogView } from "@/components/catalog-page";
import { getServices, type Resource } from "@/lib/catalog";

const pageSize = 6;

export default function ServicesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<CatalogView>("table");
  const [page, setPage] = useState(1);
  const [sortAscending, setSortAscending] = useState(true);

  useEffect(() => {
    getServices()
      .then(setResources)
      .catch((error) => setError(error instanceof Error ? error.message : "Unable to load resources."))
      .finally(() => setLoading(false));
  }, []);

  const query = search.trim().toLowerCase();
  const filtered = resources.filter((resource) => [
    resource.service_name, resource.program_name, resource.description,
    resource.target_population, resource.referral_instruction, ...(resource.keywords ?? []),
  ].some((value) => value?.toLowerCase().includes(query)))
    .sort((a, b) => sortAscending
      ? a.service_name.localeCompare(b.service_name)
      : b.service_name.localeCompare(a.service_name));
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  return (
    <CatalogPage
      resources={filtered.slice((page - 1) * pageSize, page * pageSize)}
      search={search}
      onSearch={(value) => { setSearch(value); setPage(1); }}
      view={view}
      onViewChange={setView}
      sortAscending={sortAscending}
      onSortChange={() => { setSortAscending(!sortAscending); setPage(1); }}
      page={page}
      pageSize={pageSize}
      totalPages={totalPages}
      onPageChange={setPage}
      loading={loading}
      error={error}
    />
  );
}
