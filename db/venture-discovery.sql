-- Additive public read-only research archive, no learner data.
begin;
create table if not exists public.st_venture_signals(
 id text primary key check(id ~ '^[0-9a-f]{64}$'),
 fingerprint text not null unique check(fingerprint ~ '^[0-9a-f]{64}$'),
 title text not null check(char_length(title) between 1 and 240),
 url text not null check(char_length(url) between 10 and 1000 and url ~ '^https://'),
 published_at timestamptz not null,
 source_id text not null check(source_id in ('pib','nsf-news','nsf-funding','eu','qwen','deepseek')),
 source_name text not null check(char_length(source_name) between 1 and 100),
 region text not null check(region in ('India','USA','European Union','China')),
 kind text not null check(kind in ('policy','research','funding','technology')),
 category text not null check(category in ('AI & digital','Energy & climate','Electronics & manufacturing','Food & biotech','Infrastructure & logistics','Research commercialization')),
 first_seen timestamptz not null default now()
);
create index if not exists st_venture_signals_date_idx on public.st_venture_signals(published_at desc);
alter table public.st_venture_signals enable row level security;
revoke all on public.st_venture_signals from public,anon,authenticated,service_role;
grant select on public.st_venture_signals to anon,authenticated;
grant select,insert,delete on public.st_venture_signals to service_role;
drop policy if exists venture_signals_public_read on public.st_venture_signals;
create policy venture_signals_public_read on public.st_venture_signals for select to anon,authenticated using (published_at<=now() and published_at>=now()-interval '180 days');
create table if not exists public.st_venture_refresh(
 id integer primary key check(id=1),
 checked_at timestamptz not null,
 sources jsonb not null check(jsonb_typeof(sources)='array' and jsonb_array_length(sources)<=6),
 accepted integer not null check(accepted between 0 and 100)
);
alter table public.st_venture_refresh enable row level security;
revoke all on public.st_venture_refresh from public,anon,authenticated,service_role;
grant select on public.st_venture_refresh to anon,authenticated;
grant select,insert,update on public.st_venture_refresh to service_role;
drop policy if exists venture_refresh_public_read on public.st_venture_refresh;
create policy venture_refresh_public_read on public.st_venture_refresh for select to anon,authenticated using (true);
-- Conflict on either the URL ID or normalized title is harmless, including changed headlines.
create or replace function public.st_ingest_venture_signals(records jsonb) returns integer
language plpgsql security invoker set search_path='' as $venture_ingest$
declare affected integer;
begin
 if jsonb_typeof(records) is distinct from 'array' or jsonb_array_length(records)>100 then raise exception 'Invalid research batch'; end if;
 insert into public.st_venture_signals(id,fingerprint,title,url,published_at,source_id,source_name,region,kind,category)
 select x.id,x.fingerprint,x.title,x.url,x.published_at,x.source_id,x.source_name,x.region,x.kind,x.category
 from jsonb_to_recordset(records) as x(id text,fingerprint text,title text,url text,published_at timestamptz,source_id text,source_name text,region text,kind text,category text)
 on conflict do nothing;
 get diagnostics affected = row_count;
 return affected;
end;
$venture_ingest$;
revoke all on function public.st_ingest_venture_signals(jsonb) from public,anon,authenticated;
grant execute on function public.st_ingest_venture_signals(jsonb) to service_role;
alter table public.st_venture_refresh add column if not exists last_success_at timestamptz;
-- One transaction for archive inserts, freshness metadata and retention. A late concurrent run cannot overwrite newer metadata.
create or replace function public.st_commit_venture_refresh(run jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $venture_refresh$
declare t timestamptz; previous_at timestamptz; inserted integer; available boolean; source_rows jsonb;
begin
 if jsonb_typeof(run) is distinct from 'object' then raise exception 'Invalid refresh'; end if;
 t := (run->>'checked_at')::timestamptz;
 source_rows := run->'sources';
 if t is null or t > now()+interval '5 minutes' or t < now()-interval '1 day' or jsonb_typeof(source_rows) is distinct from 'array' or jsonb_array_length(source_rows)<>6 then raise exception 'Invalid refresh metadata'; end if;
 perform pg_catalog.pg_advisory_xact_lock(73014621);
 select checked_at into previous_at from public.st_venture_refresh where id=1;
 if previous_at is not null and previous_at>=t then return jsonb_build_object('status','superseded','inserted',0); end if;
 select exists(select 1 from jsonb_array_elements(source_rows) as x(value) where x.value->>'status'='available') into available;
 inserted := public.st_ingest_venture_signals(run->'rows');
 insert into public.st_venture_refresh(id,checked_at,sources,accepted,last_success_at)
 values(1,t,source_rows,jsonb_array_length(run->'rows'),case when available then t else null end)
 on conflict(id) do update set checked_at=excluded.checked_at,sources=excluded.sources,accepted=excluded.accepted,last_success_at=coalesce(excluded.last_success_at,st_venture_refresh.last_success_at);
 if available then delete from public.st_venture_signals where published_at<t-interval '180 days'; end if;
 return jsonb_build_object('status',case when available then 'refreshed' else 'all_sources_unavailable' end,'inserted',inserted);
end;
$venture_refresh$;
revoke all on function public.st_commit_venture_refresh(jsonb) from public,anon,authenticated;
grant execute on function public.st_commit_venture_refresh(jsonb) to service_role;
notify pgrst, 'reload schema';
commit;
