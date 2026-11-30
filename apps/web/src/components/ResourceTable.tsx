
"use client";

import { useState } from "react";

export type Resource = {
  service_id: string;
  name: string;
  program_name: string | null;
  resource_type: "internal" | "external";
  description: string | null;

  // Assumption: These fields are optional until real catalog data is connected.
  target_population?: string | null;
  referral_instruction?: string | null;
  keywords?: string[] | null;
  is_active?: boolean | null;
};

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
          <th className="px-4 py-4 font-semibold">Type</th>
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
          {resource.name}
        </td>

        <td className="px-4 py-4">
          {resource.program_name ?? "Not available"}
        </td>

        <td className="px-4 py-4 capitalize">
          {resource.resource_type}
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
          <td colSpan={5} className="px-6 py-5">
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
                  Eligibility Criteria
                </p>
                {/* Assumption: Eligibility data will be provided later. */}
                <p>Not available</p>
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
                  Program Contacts
                </p>
                {/* Assumption: Contact data will be provided later. */}
                <p>Not available</p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase text-neutral-500">
                  Services Within Program
                </p>
                {/* Assumption: Related services data will be provided later. */}
                <p>Not available</p>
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
