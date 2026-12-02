# Cove Lending Studio V3.10.6 deployment
Previous production release: V3.10.5. The ₱20,000 ceiling applies to the principal of each loan (not combined borrower exposure).
Review owner-confirmed retrospective commission reallocation of existing recorded cashouts totaling ₱23,134.77, preserving original outflow amounts, dates and loan receipts. Historical source D000013 is owner-designated, not bank independently verified.
Schema migration 001 creates four RLS-protected reporting tables, a per-loan trigger and an owner-authorized payout procedure. Migration 002 guards eight whole original payout references and five pooled splits, updates regular product limits and logs every restatement.
Before any migration: verify a restorable backup and export the original outflow rows for audit; run a rollback-only dry run or isolated staging.
After: verify total cashout ₱47,950; partner commission ₱23,134.77; owner withdrawals ₱13,815.23; other expenses ₱1,000; borrowed principal repayment ₱10,000; unchanged loan and receipt records.
The existing borrower intake portal stays disabled. Specialized products may have stricter loan limits.
