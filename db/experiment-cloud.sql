-- Additive private pilot: one explicitly saved snapshot per provisioned learner.
begin;
create table public.st_cloud_experiments(user_id uuid primary key references public.st_learning_accounts(user_id),records jsonb not null default '[]'::jsonb check(jsonb_typeof(records)='array' and jsonb_array_length(records)<=8 and octet_length(records::text)<=32768),revision integer not null default 1 check(revision>0),updated_at timestamptz not null default now());
alter table public.st_cloud_experiments enable row level security;
revoke all on public.st_cloud_experiments from public,anon,authenticated;
grant select,delete on public.st_cloud_experiments to authenticated;
grant insert(user_id,records) on public.st_cloud_experiments to authenticated;
grant update(records,revision) on public.st_cloud_experiments to authenticated;
create policy experiment_owner_read on public.st_cloud_experiments for select to authenticated using(user_id=(select auth.uid()) and exists(select 1 from public.st_learning_accounts a where a.user_id=st_cloud_experiments.user_id));
create policy experiment_owner_insert on public.st_cloud_experiments for insert to authenticated with check(user_id=(select auth.uid()) and exists(select 1 from public.st_learning_accounts a where a.user_id=st_cloud_experiments.user_id));
create policy experiment_owner_update on public.st_cloud_experiments for update to authenticated using(user_id=(select auth.uid()) and exists(select 1 from public.st_learning_accounts a where a.user_id=st_cloud_experiments.user_id)) with check(user_id=(select auth.uid()) and exists(select 1 from public.st_learning_accounts a where a.user_id=st_cloud_experiments.user_id));
create policy experiment_owner_delete on public.st_cloud_experiments for delete to authenticated using(user_id=(select auth.uid()) and exists(select 1 from public.st_learning_accounts a where a.user_id=st_cloud_experiments.user_id));
create trigger st_experiment_revision before update on public.st_cloud_experiments for each row execute function public.st_progress_revision();
notify pgrst,'reload schema';
commit;
