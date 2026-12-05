"use client";

import { useState } from "react";

import type { Resource } from "@/lib/catalog";

type ResourceTableProps = {
  resources: Resource[];
};

export default function ResourceTable({
  resources,
}: ResourceTableProps) {
  // Assumption: Multiple table rows can stay expanded for comparison.
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  function toggleDetails(serviceId: string) {
    setExpandedIds((current) =>
      current.includes(serviceId)
        ? current.filter((id) => id !== serviceId)
        : [...current, serviceId]
    );
  }

  if (resources.length === 0) {
    return <p>No services found.</p>;
  }

  return (
    <table className="w-full border-collapse bg-white text-left text-sm">
      <thead>
        <tr className="border-b border-neutral-300">
          <th className="px-4 py-4 font-semibold">Service Name</th>
          <th className="px-4 py-4 font-semibold">Program</th>
          <th className="px-4 py-4 font-semibold">Description</th>
          <th className="px-4 py-4 font-semibold">Details</th>
        </tr>
      </thead>

      <tbody>
        {resources.map((resource) => {
          const expanded = expandedIds.includes(resource.service_id);

          return (
            <FragmentRow
              key={resource.service_id}
              resource={resource}
              expanded={expanded}
              onToggle={() => toggleDetails(resource.service_id)}
            />
          );
        })}
      </tbody>
    </table>
  );
}

type FragmentRowProps = {
  resource: Resource;
  expanded: boolean;
  onToggle: () => void;
};

function FragmentRow({
  resource,
  expanded,
  onToggle,
}: FragmentRowProps) {
  return (
    <>
      {/* Main resource row */}
      <tr className="border-b border-neutral-200 hover:bg-neutral-50">
        <td className="px-4 py-4 font-medium">
          {resource.service_name}
        </td>

        <td className="px-4 py-4">
          {resource.program_name ?? "Not available"}
        </td>

        <td className="px-4 py-4">
          {resource.description ?? "Not available"}
        </td>

        <td className="px-4 py-4">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className="flex items-center gap-2 whitespace-nowrap font-medium hover:underline"
          >
            {expanded ? "Hide Details" : "View Details"}
            <span aria-hidden="true">
              {expanded ? "−" : "+"}
            </span>
          </button>
        </td>
      </tr>

      {/* Assumption: Details expand below each selected table row. */}
      {expanded && (
        <tr className="border-b border-neutral-300 bg-neutral-50">
          <td colSpan={4} className="px-6 py-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="mb-1 text-xs uppercase text-neutral-500">
                  Population Served
                </p>
                <p>
                  {resource.target_population ?? "Not available"}
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase text-neutral-500">
                  How to Refer
                </p>
                <p>
                  {resource.referral_instruction ?? "Not available"}
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase text-neutral-500">
                  Search Keywords
                </p>
                <p>
                  {resource.keywords?.length
                    ? resource.keywords.join(" · ")
                    : "Not available"}
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase text-neutral-500">
                  Status
                </p>
                <p>
                  {resource.is_active === true
                    ? "Active"
                    : resource.is_active === false
                      ? "Inactive"
                      : "Unknown"}
                </p>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
