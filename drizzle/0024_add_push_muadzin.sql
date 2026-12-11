-- drizzle/0024_add_push_muadzin.sql
--
-- The muadzin whose adhan a device plays for prayer alerts (an id from MUADZIN_OPTIONS in
-- src/data/settings-data.ts). A signed-in user's choice is read from their account settings; a guest has no
-- account, so their device says it when it subscribes and when the choice changes.
--
-- ORDER MATTERS: apply this BEFORE deploying the code that reads the column. The prayer-alert job selects every
-- column of push_subscription, so code that expects "muadzin" fails against a database that does not have it yet.
-- The statement is safe to run twice.
ALTER TABLE "push_subscription" ADD COLUMN IF NOT EXISTS "muadzin" text;
