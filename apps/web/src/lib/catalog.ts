import { config } from "./config";

export type Resource = {
  service_id: string;
  service_name: string;
  program_name: string | null;
  description: string | null;
  target_population: string | null;
  referral_instruction: string | null;
  keywords: string[] | null;
  is_active: boolean | null;
};

export async function getServices(): Promise<Resource[]> {
  const resources: Resource[] = [];
  const limit = 100;

  // Load every page so local search and sorting cover the entire active catalog.
  while (true) {
    const params = new URLSearchParams({ limit: String(limit), offset: String(resources.length) });
    const response = await fetch(`${config.apiBaseUrl}/services?${params}`);
    if (!response.ok) {
      throw new Error(`Unable to load resources (status ${response.status}).`);
    }
    const page: Resource[] = await response.json();
    resources.push(...page);
    if (page.length < limit) return resources;
  }
}
