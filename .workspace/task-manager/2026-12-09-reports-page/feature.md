# Build the first reports page [Active]

**Feature ID.** `Proj-001`

**Purpose:** Give users a reports page where they can browse and filter sample data, and provide a working page for the [CSV export feature](../2026-12-09-reports-csv-export/feature.md).
**NOT included:** CSV export, live data, authentication, and deployment.
**Dependencies:** None. This is the first application feature in the workspace.

**Proposed behavior.** The page opens with a table of sample records. For the first version, use fictional sales records with date, customer, amount, and status columns. Users can filter by status, sort by date with the newest records first by default, and clear the filter. Show an empty state when no records match. Keep the table's column definitions and filtered, sorted rows available for the later CSV export.

## 1 Run a reports page with sample data [Review]

**Assignee:** —

- Choose a lightweight toolchain and document how to run it locally.
- Add a reports page that renders fictional sales records in a table with labeled columns.
- Verify that the documented command starts the app and the sample rows appear.

> note (2026-12-09): Implemented a static HTML/CSS page. Verified the documented local server returns the four sample rows, expected column headers, and stylesheet. The workspace has no Git repository for the review checkpoint.

> [review-request] (2026-12-09): Solo review handoff for Proj-001. The static reports page and local run instructions are ready for review.
> Commit: a0a22f2121aa29f5cfd4672fd4ba2a33050d8317 (root commit; no prior baseline).
> Files: .gitignore, .workspace/task-manager/2026-12-09-reports-csv-export/feature.md, .workspace/task-manager/2026-12-09-reports-page/feature.md, AGENTS.md, README.md, reports/index.html, reports/styles.css
> Validation: git diff --cached --check passed before committing. The documented local server returned HTTP 200 for HTML and CSS matching the checkpoint byte for byte. The HTML contains four sample rows and the expected column headers.
> NOT validated: Browser rendering was not inspected. No automated build, test, lint, or format commands are configured.

> note (2026-12-09): Solo self-review of a0a22f2. Inspected headless Chrome screenshots at 1280 × 800 and 390 × 844. The desktop view displays all four columns and four sample records. At narrow width the table is clipped to its horizontal scroll region. Keyboard scrolling was not exercised. The task meets its implementation scope. Formal completion awaits authenticated reviewer approvals required by Startup Factory.

## 2 Filter and sort the report [Review]

**Assignee:** —

- Add a status filter and a clear action. Let users switch between newest and oldest first.
- Show a clear message when no records match, with a way to reset the filter.
- Use one source for the filtered, sorted rows and visible column definitions so the CSV feature can use the same data.
- Verify the default view, filters, sort order, empty state, and reset behavior.

> note (2026-12-09): Implemented and verified the status filter, date order, empty state, and clear action in Chrome. Clearing the status preserves the selected date order. The Cancelled option has no sample records, so it exercises the empty state. The table uses shared row and column definitions for the later CSV export.

> [review-request] (2026-12-09): Solo review handoff for Proj-001 Task 2. The reports page supports status filtering, date ordering, an empty state, and clearing the status while preserving the chosen order. Shared data and column definitions support later CSV export.
> Commit: 413fb50c2bf26ab544d90fb29286b0739e555196, compared with 7a981329b6ba9eae5a2c0f5e51c5383eb8474501.
> Files: .workspace/task-manager/2026-12-09-reports-page/feature.md, reports/index.html, reports/report-data.js, reports/reports.js, reports/styles.css
> Validation: JavaScript syntax checks and the staged whitespace check passed. Local Chrome verified initial rows, status options, date sorting, empty state, and clearing the filter. The updated dropdown arrow spacing was visually checked in Chrome.
> NOT validated: Other browsers and the hosted GitHub Pages site were not tested for this revision. No automated build, test, lint, or format commands are configured.
