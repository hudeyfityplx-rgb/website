import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "gqqgln3b",
  dataset: "production",
  useCdn: true,
  apiVersion: "2026-11-23",
});