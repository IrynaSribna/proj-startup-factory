# Add CSV export to the reports page [Planned]

**Purpose:** Let users download the reports they can view as a CSV for spreadsheet analysis.
**NOT included:** Scheduled exports, other file formats, or configurable export columns.
**Dependencies:** Access to the reports application, its data query and permission checks, and its test suite. The application source is absent from this workspace, so file paths and integration points need confirmation before implementation.

**Proposed behavior.** Add an “Export CSV” action to the reports page. Export all authorized rows matching the applied filters, across pages, in the current sort order. Use the report's visible data columns in display order. A report with zero matching rows downloads a header-only CSV. Use UTF-8 and a filename such as `reports-2026-12-09.csv`. Show an actionable message if the export fails or exceeds the supported size.

## 1 Download a CSV from the reports page [Planned]

**Assignee:** —

Deliver the core export through the existing reports page and data access layer.

- Locate the reports UI, query, permission checks, and test entry points. Reuse those boundaries for the action and export.
- Apply the same report permissions, row-level restrictions, filters, and sort to the export. Omit pagination and exclude internal fields.
- Generate the CSV using a standard serializer. Verify that a filtered, sorted report spanning multiple pages exports the expected rows and that unauthorized rows and fields are excluded.

## 2 Handle empty reports and spreadsheet edge cases [Planned]

**Assignee:** —

Build on task 1 so the file opens correctly with realistic report data.

- Return headers for zero matching rows.
- Test commas, double quotes, line breaks, Unicode, and null values against the chosen CSV serializer.
- Neutralize formula-like values in untrusted text cells using the project's spreadsheet export policy or a documented strategy. Preserve typed numbers such as negative amounts.

## 3 Give users feedback during large or failed exports [Planned]

**Assignee:** —

Build on task 1 so users can tell whether a download started and what to do when it fails.

- Set a supported export size based on the reports query and deployment constraints. If the limit is exceeded, tell users to narrow their filters instead of silently truncating the file.
- Prevent duplicate submissions while the request is pending and restore the action after success or failure.
- Verify pending, failure, limit, and retry behavior through the reports page.
