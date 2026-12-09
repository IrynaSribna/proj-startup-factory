# Build the first reports page [Active]

**Feature ID.** `Proj-001`

**Purpose:** Give users a reports page where they can browse and filter sample data, and provide a working page for the [CSV export feature](../2026-12-09-reports-csv-export/feature.md).
**NOT included:** CSV export, live data, authentication, and deployment.
**Dependencies:** None. This is the first application feature in the workspace.

**Proposed behavior.** The page opens with a table of sample records. For the first version, use fictional sales records with date, customer, amount, and status columns. Users can filter by status, sort by date with the newest records first by default, and clear the filter. Show an empty state when no records match. Keep the table's column definitions and filtered, sorted rows available for the later CSV export.

## 1 Run a reports page with sample data [Active]

**Assignee:** —

- Choose a lightweight toolchain and document how to run it locally.
- Add a reports page that renders fictional sales records in a table with labeled columns.
- Verify that the documented command starts the app and the sample rows appear.

> note (2026-12-09): Implemented a static HTML/CSS page. Verified the documented local server returns the four sample rows, expected column headers, and stylesheet. The workspace has no Git repository for the review checkpoint.

## 2 Filter and sort the report [Planned]

**Assignee:** —

- Add a status filter and a clear action. Let users switch between newest and oldest first.
- Show a clear message when no records match, with a way to reset the filter.
- Use one source for the filtered, sorted rows and visible column definitions so the CSV feature can use the same data.
- Verify the default view, filters, sort order, empty state, and reset behavior.
