-- A research-only token, no general service-role credential in the web application.
begin;
create schema if not exists st_research_writer;
revoke all on schema st_research_writer from public,anon,authenticated;
grant usage on schema st_research_writer to anon;
create table if not exists st_research_writer.credential(id integer primary key check(id=1),token_hash bytea not null check(octet_length(token_hash)=32));
alter table st_research_writer.credential enable row level security;
revoke all on st_research_writer.credential from public,anon,authenticated;
create or replace function st_research_writer.commit_run(run jsonb,writer_token text) returns jsonb
language plpgsql security definer set search_path='' as $scoped$
declare expected bytea;
begin
 if writer_token is null or writer_token !~ '^[0-9a-f]{64}$' then raise exception 'Research writer denied' using errcode='42501';end if;
 select token_hash into expected from st_research_writer.credential where id=1;
 if expected is null or expected<>pg_catalog.sha256(pg_catalog.convert_to(writer_token,'UTF8')) then raise exception 'Research writer denied' using errcode='42501';end if;
 if run is null or octet_length(run::text)>250000 then raise exception 'Research batch too large' using errcode='22023';end if;
 return public.st_commit_venture_refresh(run);
end;
$scoped$;
revoke all on function st_research_writer.commit_run(jsonb,text) from public,anon,authenticated;
grant execute on function st_research_writer.commit_run(jsonb,text) to anon;
create or replace function public.st_commit_venture_scoped(run jsonb,writer_token text) returns jsonb
language sql security invoker set search_path='' as $wrapper$ select st_research_writer.commit_run(run,writer_token) $wrapper$;
revoke all on function public.st_commit_venture_scoped(jsonb,text) from public,anon,authenticated;
grant execute on function public.st_commit_venture_scoped(jsonb,text) to anon;
notify pgrst, 'reload schema';
commit;
