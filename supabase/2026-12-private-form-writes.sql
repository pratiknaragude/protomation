-- Apply after the deployed application writes using SUPABASE_FORM_WRITE_KEY.
-- Re-run after any legacy setup script that creates public insert policies.
begin;

drop policy if exists "website may submit enquiries" on public.protomation_enquiries;
drop policy if exists "website may record events" on public.protomation_site_events;

revoke all on public.protomation_enquiries, public.protomation_site_events from public, anon, authenticated;
grant insert on public.protomation_enquiries, public.protomation_site_events to service_role;

commit;
