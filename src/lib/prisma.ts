/**
 * LIRAAH Database Client Placeholder (Phase 2 Integration)
 *
 * In Phase 1 (Frontend Foundation), the storefront operates with curated
 * curated local catalog data in `src/data/catalog.ts`.
 * In Phase 2, install `@prisma/client` and configure Supabase `DATABASE_URL`
 * and `DIRECT_URL` environment variables to enable live PostgreSQL queries.
 */

export const DATABASE_STATUS = {
  mode: "preview" as const,
  provider: "PostgreSQL / Supabase (Phase 2 Ready)",
  schemaPath: "prisma/schema.prisma",
};
