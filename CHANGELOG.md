## V3.10.6 — Partner Commissions and ₱20,000 Per-Loan Limit
- Separate actual owner drawings, paid partner commissions, lending expenses and capital repayments without duplicating cash outflows.
- Historical commission allocations are protected by owner-directed, audited database migration.
- The maximum for each new individual loan is ₱20,000, not the combined borrower exposure; product-specific smaller limits still apply.

## V3.10.5 — Whole-Peso Dashboard Display
- All Dashboard monetary figures now display rounded whole Philippine pesos, avoiding visual clutter from centavos.
- Financial record precision, receipt allocations, full-detail screens, accounting exports, and database values remain unchanged.
- Percentages retain their existing precision, and the expanded exact monthly breakdown remains full-precision.

## 3.10.4 — Clarity Light Theme & Readability Repair (November 11, 2026)

- Defaulted the authenticated Cove Studio workspace to **Clarity Light** while retaining the Nocturne appearance through a working top-bar toggle.
- Kept the teal navigation sidebar and portfolio hero; replaced the surrounding near-black canvas with a premium off-white workspace and white content cards.
- Repaired the nearly invisible **Factors increasing assets** heading and strengthened chart legends, axis labels, summary labels, table headers and row contrast throughout `/studio`.
- Increased important label font sizes and added clear keyboard focus states for both desktop and mobile.
- Theme choice persists locally; safely falls back to Light if browser storage is unavailable.
- No loan, receipt, cashbook, funding or financial calculation changes; no Supabase migration.

## V3.10.3 — Nocturne premium dashboard styling (2026-11-09)

- Applies the approved dark teal, mint and lime visual direction to the principal Cove workspace with more compact and consistent dashboard spacing.
- Re-styles the hero, lending KPIs, funding source donut/signed bars, contractual/received-interest chart, collections chart, risk monitor and tabular modules without altering financial figures.
- Removes repeated explanatory notes in dashboard cards and redundant exact table titles (distinct table headings remain).
- Restores the functional portfolio Refresh control and keeps sidebar vertical scrolling.
- No database migration or posting changes. The full Next.js build and deployment still require the local quality gate.

## V3.10.2 — Compact Asset Mix and Monthly Interest Performance

- Maintains the existing doughnut Asset Source Mix and its auditable owner-capital computation, using net owner capital, retained cash-basis lending earnings and outstanding borrowed funding—not gross historical capital infusion as a false current-asset share.
- Rebuilds the adjacent Scheduled Interest & Maturity card in the approved compact format: monthly contractual interest on the left and a seven-month interest bar chart on the right.
- Adds interactive **Received / Scheduled** views. Received is actual net posted interest receipts by month, including reversals. Scheduled is an evenly allocated contract-interest-by-installment due-month comparison, not recognized income or an accrual.
- Keeps final contractual due date, collection planner shortcut, and expandable loan-level interest breakdown below the chart.
- Both charts react to the as-of date; historical reconciliation differences remain in Data Integrity, and negative owner capital still uses signed bars instead of an invalid doughnut.
- UI only. No database schema, loan terms, receipt allocation or capital ledger changes.

## V3.10.1 — Asset Source Mix Doughnut (November 2026)

- Replaced the flat signed funding bars on the dashboard with a premium doughnut and amount/percentage legend **when all funding categories are nonnegative**.
- Uses net owner capital, retained earnings, and outstanding borrowed capital as live source components; gross capital infusion is shown in the calculation strip, not misrepresented as today's asset balance.
- Preserved the capital infusion, original borrowed-funding, withdrawals, and net-owner-capital calculation underneath the chart.
- Displays classified funding subtotal separately from total portfolio assets when reconciliation items remain. Legacy differences continue to belong in Data Integrity.
- Falls back to signed funding bars when a category is negative, instead of an invalid positive-share doughnut. Supports zero funding and mobile sizes.
- No SQL migration, accounting write, or new dependency.

## V3.10 — Dashboard cleanup and navigation polish

- Removed duplicate top-level actions so **Record collection** and **New loan** are not repeated across the shell.
- Simplified the dashboard header by removing the extra descriptive note and the low-value disclosure footer.
- Polished the Cove brand mark and favicon for a more complete product feel, while keeping the same visual identity.
- Made the left sidebar scrollable so lower modules remain reachable without browser zoom changes.
- Refined top-right controls into cleaner notification/help utilities for a more production-ready look.

## V3.7 — Owner capital sources and optional verified legacy allocation repair

- Compact gross capital -> borrowed capital -> owner withdrawals -> net owner capital breakdown.
- Signed asset-source bars for retained earnings, external debt, and net owner position; no misleading negative pie share.
- Optional, guarded ₱8 historical receipt allocation reclassification with read-only preview and per-receipt audit log. No automatic database writes.
- Keeps live ledger checking; the dashboard does not present the tiny legacy residual as an ownership category.

## 3.6.0 — Live Integrity & Interest Drilldown

- Replaced frozen workbook-to-live comparison on Data Integrity Center with as-of live transaction consistency checks and actionable receipt / loan allocation issues.
- Retained audit history and duplicate source reference warnings, without treating routine post-import transactions as reconciliation errors.
- Simplified Asset Source Mix and removed redundant Financial Statements links from dashboard cards.
- Added a loan-level expandable breakdown of monthly flat contractual interest; totals tie to the headline and respond to as-of changes.
- No new migration, financial writes or dependencies.

# Changelog

## 3.5.0 — Asset Source Mix and Financial Statements
- Adds an owner-capital / retained-cash-earnings / borrowed-funding reconciliation to the dashboard.
- Replaces the previous duplicated capital total block while retaining monthly contractual interest, scheduled final due date, and Factors Increasing Assets.
- Negative net owner contributions are displayed explicitly, not forced into a positive percentage doughnut.
- Adds a separate, authenticated Financial Statements module with monthly, quarterly, yearly and custom periods; income, cash flow and financial-position management views; CSV export and browser print-to-PDF.
- Preserves existing lending posting logic and cashbook; no schema migration needed.
- Adds comprehensive classification, reversal and navigation regression tests.

## V3.4 — Owner-controlled loan cancellation (October 24, 2026)
- Added **Cancel loan** to each current loan drawer, including imported loans when separately acknowledged.
- Does not hard-delete financial history. Requires real disbursement and refund verification, zero outstanding receipts, and a reason.
- Database procedure inserts a dated release contra-entry and audit snapshot atomically; it blocks unresolved payments, mapped transactions, loan extensions and linked cash outflows.
- Cancellation appears as **Cancelled** in the interface and remains within the existing Voided reporting filter; preserved V2.3 test-only void remains available for test entries.
- Changes to existing reports only take effect on the cancellation date; historical as-of positions remain unchanged.

## V3.2 — Portfolio asset-movement chart (October 2026)

- Restored **Factors increasing assets** directly on the executive dashboard, alongside existing collections/release comparisons.
- Shows opening portfolio assets, monthly capital infusions, interest cash receipts, cash outflows, closing portfolio assets, and any separately disclosed allocation-adjustment amount.
- Added All history / 12 months / 6 months controls, hover details, monthly audit table, and CSV export.
- Handles past-dated reporting, receipt reversals, loan voids, and months without transactions without creating or mutating ledger records.
- No database migration; retains the historical ₱8 principal/interest classification difference as a disclosed reconciliation item.

## V3.1 — Executive Dashboard & Portfolio Risk (2026-10-17)

- Rebuilt the lending dashboard around a high-priority financial overview, a readable capital and interest module, portfolio-quality panel, action-oriented collection queue, and source-backed charts.
- Principal-weighted PAR30, PAR60 and PAR90 **proxies** and five principal aging buckets. These exclude special renegotiation treatment unless the loan is past due; see definitions.
- Added active-borrower count, collection-coverage explanation and prioritized follow-up list. Kept historical interest reference inside a collapsible disclosure rather than displaying it as the headline.
- Preserved existing cashbook, transactions, V3 Operations Center, loan voiding and extensions. No SQL migration.
- WCAG-minded contrast and responsive typography with user-selectable as-of date.
- Added tests for PAR denominators, past-date behavior, settled/voided loans, and empty portfolios.

## V3.0 — Consolidated financial operations suite

- Loan servicing: as-of-safe due-date extensions, original term preservation, full contractual payoff quote; review-only interest waiver, renewal and restructure requests.
- Borrower statements with loan history, receipts and reversals, and print-to-PDF.
- Cash/bank/e-wallet account mapping with double-count prevention, bank statement reconciliation snapshots and explicit unassigned balances; does not mutate global ledger cash.
- Collection follow-up history, promise tracking and manual reminder drafts (no unsolicited external messages).
- Cash-basis income/expense segmentation, forward installment cash scenarios, and audit/export operations center.
- Additive owner-guarded and RLS-protected SQL migration; no change to imported records or original V2.3 loan void RPC.
- As-of-sensitive extension projection and explicit tests for history, reversals, voids, coverage and forecasts.
- Scope exclusions and secure release checklist: `UPGRADE_V3_0.md`.

# Changelog

## 2.2.0 — Premium user experience

- Redesigned executive dashboard with dark teal + emerald visual identity, portfolio asset banner and six meaningful lending KPIs.
- Added dedicated Collections register: search, month/reversal filters, loan links, CSV export and existing post-payment workflow.
- Added cashflow chart 6M/12M controls, portfolio concentration and overdue attention summary.
- Simplified menu labels, improved mobile navigation/overlay, keyboard-friendly loan row access and form legibility.
- Improved reconciliation messaging for workspaces without an imported baseline and detected repeated source receipts more precisely.
- Added UI contract checks. Ledger, authentication endpoints, and database schema are unchanged.
- Full Next.js production build requires local `npm run check` before pushing.

# Changelog

## 2.1.0 — Source stabilization
- Same-origin Next.js auth handler fixes dependency on browser-to-Supabase signup fetch.
- Public read-only health endpoint but exposes only connection status and safe error descriptions.
- Corrected strict TypeScript errors in ledger and Supabase cookies.
- PostCSS `^8.5.23` npm override without upgrading Next to 16.
- Added authentication diagnostics unit tests, pre-push validation and GitHub Actions workflow.
- Improved ignored temporary and private files; retained Supabase schema and data import protocol.

### Must verify before production rollout
Full dependency installation, Next.js type-check/build and vulnerability audit **were not runnable from the generation environment without npm registry access**. Run `npm install --include=dev`, `npm run check`, and `npm audit --omit=dev` on a connected local machine. Then validate real Supabase signup and workspace creation.

## 2.3.0 — Atomic void test loan and receipt reversal (2026-10-17)

- Added V2.3 additive SQL migration with `loan_voids` journal and owner-only atomic `cove_void_test_loan` RPC.
- Voids remaining receipts (once) and offsets original release without physical deletion or retroactive editing.
- Introduced clear user confirmation, read-only void preview, audit events, and voided loan status.
- Reconciles principal, overdue, cash, reporting, monthly cash bridge, and as-of histories with void entries.
- Added defensive tests for voided loan cash math, already-reversed receipts, and integration contract.
- SQL migration must be applied before the V2.3 code is deployed. Live Supabase integration testing is still required.

## 2.4.0 — Capital & collection intelligence

- Added live active-capital summary panel, monthly contractual flat interest and latest due date of active loans, with separate cash-basis interest and legacy-source comparison.
- Added Collection planner with loan/borrower search, overdue, due today, next 7/30 day filters, partial-payment application and receipt action.
- Added contractual due coverage and four aging buckets to Insights & Reports.
- Added seven portfolio intelligence tests plus one render smoke test; retained V2.3 voided-loan logic and historical snapshots.
- No Supabase migration. Full local quality gate required before deploying to Vercel.

## 3.3.0 — Audited loan detail corrections
- Added **Edit loan details** to the loan drawer with borrower, product, principal, rate, term and repayment-date/frequency controls.
- Added an authenticated owner-only SQL preview/commit transaction, with optimistic concurrency and mandatory reason/confirmation.
- Regenerates loan schedule and recomputes receipt splits where required, preserving receipt amounts, dates and references and archiving all old values.
- Blocks incompatible corrections involving voided loans, approved extensions, mapped cash releases, or overpaid corrected contracts.
- Added correction audit history, UI, tests, and a staging-first release guide. Existing SQL migrations and imported source baseline are preserved.

## V3.8 — Funding corrections & invitation-only borrower applications
- Added owner-only, audited classification corrections for posted capital/outflows; amount and date remain untouched.
- Added documented, noncash owner-paid settlement of external borrowings, with no fund-cash or asset effect.
- Updated cash-basis funding/financial-position calculations to account for owner-settled liabilities by effective date.
- Added borrower application preview and owner review queue, disabled by default behind database/environment gates.
- Restricted borrower application records to workspace owners; one-time token links are SHA-256 hashed at rest.
- No automatic loan creation, credit decision, money release, messaging or KYC document upload.
- New additive migration `202611070001_cove_v38_funding_applications.sql` needs staging verification.

## 3.9.0 — Applicant review and tracking (2026-11-07)
- Applicant reference and separate high-entropy status code with limited public status endpoint; tracking secrets stored hashed.
- Four owner-only verification checks, status review history, and approval guard enforced at the database layer.
- Private tracking code reissue for legacy and lost-code applicants; earlier code invalidated.
- No borrower documents uploaded, no automatic loan creation, and public intake remains disabled by default.
- One additive Supabase migration: `202611080001_cove_v39_application_reviews.sql`.
