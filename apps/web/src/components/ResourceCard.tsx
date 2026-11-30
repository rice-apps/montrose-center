
"use client";

import { useState } from "react";
import type { Resource } from "./ResourceTable";

type ResourceCardProps = {
  resource: Resource;
  number: number;
};

export default function ResourceCard({
  resource,
  number,
}: ResourceCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="flex flex-col border border-neutral-300 bg-white p-4">
      {/* Card number, status, and image placeholder */}
      <div className="mb-4 flex items-start justify-between">
        <span className="text-4xl font-normal">
          {String(number).padStart(2, "0")}
        </span>

        <div className="flex items-center gap-2">
          <span className="border border-neutral-300 px-2 py-1 text-[10px] uppercase">
            {resource.is_active === true
              ? "Active"
              : resource.is_active === false
                ? "Inactive"
                : "Unknown"}
          </span>

          {/* Assumption: Resource images will be provided later. */}
          <span className="flex h-8 w-8 items-center justify-center bg-neutral-100 text-[10px] text-neutral-500">
            IMG
          </span>
        </div>
      </div>

      {/* Program and service information */}
      <p className="text-[10px] uppercase text-neutral-500">
        {resource.program_name ?? "Program not available"}
      </p>

      <h2 className="text-lg font-semibold">
        {resource.name}
      </h2>

      <p className="mb-3 text-xs text-neutral-500">
        {resource.description ?? "Not available"}
      </p>

      {/* Resource information in two columns */}
      <div className="border-t border-neutral-300 pt-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
          <div>
            <p className="text-[10px] uppercase text-neutral-500">
              Population Served
            </p>
            <p className="text-xs">
              {resource.target_population ?? "Not available"}
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase text-neutral-500">
              Eligibility Criteria
            </p>
            {/* Assumption: Eligibility data will be provided later. */}
            <p className="text-xs">Not available</p>
          </div>

          <div>
            <p className="text-[10px] uppercase text-neutral-500">
              How to Refer
            </p>
            <p className="text-xs">
              {resource.referral_instruction ?? "Not available"}
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase text-neutral-500">
              Program Contacts
            </p>
            {/* Assumption: Contact data will be provided later. */}
            <p className="text-xs">Not available</p>
          </div>

          <div>
            <p className="text-[10px] uppercase text-neutral-500">
              Services Within Program
            </p>
            {/* Assumption: Related services data will be provided later. */}
            <p className="text-xs">Not available</p>
          </div>

          <div>
            <p className="text-[10px] uppercase text-neutral-500">
              Search Keywords
            </p>
            <p className="text-xs">
              {resource.keywords?.length
                ? resource.keywords.join(" · ")
                : "Not available"}
            </p>
          </div>
        </div>
      </div>

      {/* Keep the details button above the expanded information. */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="mt-4 flex w-full items-center justify-between border-t border-neutral-300 pt-3 text-left text-[11px] font-semibold uppercase"
      >
        <span>
          {expanded
            ? "Hide Resource Details"
            : "View Resource Details"}
        </span>

        <span className="text-base">
          {expanded ? "−" : "+"}
        </span>
      </button>

      {/* Assumption: Additional details expand below the button. */}
      {expanded && (
        <div className="mt-3 border-t border-neutral-300 pt-3 text-xs">
          <p className="mb-2 font-semibold">
            Additional Resource Information
          </p>

          <p>
            <strong>Service Type:</strong>{" "}
            {resource.resource_type}
          </p>

          <p className="mt-2 break-all">
            <strong>Service ID:</strong>{" "}
            {resource.service_id}
          </p>
        </div>
      )}
    </article>
  );
}
