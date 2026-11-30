-- Additive coaching test series pilot. No gateway, real minor data, or automatic billing.
begin;
create table st_private.institute_tiers(
 institute_id uuid primary key references public.st_institutes(id),
 tier text not null check(tier in ('free','starter','enterprise')),
 revision integer not null check(revision>0), updated_at timestamptz not null default now()
);
create table st_private.tier_events(
 institute_id uuid not null references public.st_institutes(id), revision integer not null,
 tier text not null check(tier in ('free','starter','enterprise')), actor_id uuid not null references auth.users(id),
 created_at timestamptz not null default now(), primary key(institute_id,revision)
);
create table st_private.test_series(
 id uuid primary key default gen_random_uuid(), institute_id uuid not null references public.st_institutes(id),
 batch_id uuid not null, title text not null check(length(btrim(title)) between 3 and 100),
 fee_paise integer not null check(fee_paise between 0 and 1000000),
 status text not null default 'draft' check(status in ('draft','published','closed')),
 questions jsonb not null check(jsonb_typeof(questions)='array' and jsonb_array_length(questions) between 3 and 20),
 created_at timestamptz not null default now(), unique(institute_id,id),
 foreign key(institute_id,batch_id) references public.st_batches(institute_id,id)
);
create index test_series_scope_idx on st_private.test_series(institute_id,status,created_at desc);
create table st_private.test_fee_invoices(
 institute_id uuid not null,series_id uuid not null,learner_id uuid not null,invoice_id uuid not null unique,
 primary key(series_id,learner_id),
 foreign key(institute_id,series_id) references st_private.test_series(institute_id,id),
 foreign key(institute_id,learner_id) references public.st_learners(institute_id,id),
 foreign key(invoice_id) references public.st_invoices(id)
);
alter table st_private.test_fee_invoices enable row level security;
revoke all on st_private.test_fee_invoices from public,anon,authenticated;
create table st_private.test_enrollments(
 institute_id uuid not null, series_id uuid not null, learner_id uuid not null,
 receipt_id uuid unique references public.st_receipts(id),
 created_at timestamptz not null default now(), score integer check(score>=0 and score<=20), submitted_at timestamptz,
 primary key(series_id,learner_id),
 foreign key(institute_id,series_id) references st_private.test_series(institute_id,id),
 foreign key(institute_id,learner_id) references public.st_learners(institute_id,id),
 check((score is null)=(submitted_at is null))
);
create index test_enrollment_learner_idx on st_private.test_enrollments(institute_id,learner_id);
alter table st_private.institute_tiers enable row level security;
alter table st_private.tier_events enable row level security;
alter table st_private.test_series enable row level security;
alter table st_private.test_enrollments enable row level security;
revoke all on st_private.institute_tiers,st_private.tier_events,st_private.test_series,st_private.test_enrollments from public,anon,authenticated;
create function st_private.test_series_action(input jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare a text:=input->>'action'; tenant uuid; target uuid; learner uuid; receipt uuid; t text; rev integer; cap integer; price integer; n integer; score_value integer; invoice_ref uuid; page_offset integer:=0; s st_private.test_series%rowtype; e st_private.test_enrollments%rowtype; q jsonb;
begin
 if input is null or octet_length(input::text)>30000 then raise exception 'Request too large' using errcode='22023';end if;
 if not st_private.account_allowed() then raise exception 'Verified active account required' using errcode='42501'; end if;
 if a in ('list','admin_list') then
  page_offset:=coalesce((input->>'offset')::integer,0);
  if page_offset<0 or page_offset%100<>0 then raise exception 'Invalid page' using errcode='22023';end if;
 end if;
 if a='admin_list' or a='assign' then
  if not st_private.is_admin() then raise exception 'Platform admin required' using errcode='42501'; end if;
  if a='admin_list' then return jsonb_build_object('offset',page_offset,'institutes',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from (select i.id,i.name,coalesce(p.tier,'free') tier,coalesce(p.revision,0) revision from public.st_institutes i left join st_private.institute_tiers p on p.institute_id=i.id order by i.id limit 100 offset page_offset) x)); end if;
  tenant:=(input->>'institute')::uuid;t:=input->>'tier';rev:=(input->>'revision')::integer;
  if t is null or t not in ('free','starter','enterprise') or rev is null or rev<0 then raise exception 'Invalid tier' using errcode='22023';end if;
  perform 1 from public.st_institutes where id=tenant for update;
  if not found then raise exception 'Unknown institute' using errcode='22023';end if;
  if rev<>coalesce((select revision from st_private.institute_tiers where institute_id=tenant),0) then raise exception 'Stale tier' using errcode='23505';end if;
  if t=coalesce((select tier from st_private.institute_tiers where institute_id=tenant),'free') then raise exception 'Unchanged tier' using errcode='22023';end if;
  insert into st_private.institute_tiers values(tenant,t,rev+1,now()) on conflict(institute_id) do update set tier=excluded.tier,revision=excluded.revision,updated_at=excluded.updated_at;
  insert into st_private.tier_events(institute_id,revision,tier,actor_id) values(tenant,rev+1,t,auth.uid());
  return jsonb_build_object('tier',t,'revision',rev+1);
 end if;
 select id into tenant from public.st_institutes where owner_id=auth.uid();
 if a='list' then
  if tenant is not null then return jsonb_build_object('offset',page_offset,'owner',true,'tier',coalesce((select tier from st_private.institute_tiers where institute_id=tenant),'free'),
   'batches',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from (select id,name from public.st_batches where institute_id=tenant order by created_at desc,id desc limit 100 offset page_offset) x),
   'learners',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from (select id,code,batch_id from public.st_learners where institute_id=tenant order by created_at desc,id desc limit 100 offset page_offset) x),
   'feeInvoices',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from (select series_id,learner_id,invoice_id from st_private.test_fee_invoices where institute_id=tenant order by series_id,learner_id limit 100 offset page_offset) x),
   'receipts',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from (select r.id,i.id invoice_id,i.learner_id,r.amount_paise,i.description from public.st_receipts r join public.st_invoices i on i.id=r.invoice_id and i.institute_id=r.institute_id where r.institute_id=tenant and not exists(select 1 from st_private.test_enrollments z where z.receipt_id=r.id) order by r.created_at desc,r.id desc limit 100 offset page_offset) x),
   'series',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from (select id,batch_id,title,fee_paise,status,jsonb_array_length(questions) question_count from st_private.test_series where institute_id=tenant order by created_at desc,id desc limit 100 offset page_offset) x),
   'enrollments',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from (select z.series_id,z.learner_id,l.code,z.score,z.submitted_at from st_private.test_enrollments z join public.st_learners l on l.id=z.learner_id where z.institute_id=tenant order by z.created_at desc,z.series_id,z.learner_id limit 100 offset page_offset) x));end if;
  return jsonb_build_object('offset',page_offset,'owner',false,'series',(select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from (select s.id,s.institute_id,s.title,s.status,s.fee_paise,jsonb_array_length(s.questions) question_count,z.learner_id,z.score,z.submitted_at,m.role from st_private.test_enrollments z join st_private.test_series s on s.id=z.series_id join public.st_memberships m on m.institute_id=z.institute_id and m.user_id=auth.uid() and m.active and m.role in ('student','guardian') join public.st_learner_access l on l.institute_id=z.institute_id and l.learner_id=z.learner_id and l.user_id=m.user_id and l.revoked_at is null and l.approved_at<=now() order by z.created_at desc limit 100 offset page_offset) x));
 end if;
 if a in ('create','publish','close','enroll','invoice') then
  if tenant is null then raise exception 'Institute owner required' using errcode='42501';end if;
  perform 1 from public.st_institutes where id=tenant for update;
  t:=coalesce((select tier from st_private.institute_tiers where institute_id=tenant),'free');
  cap:=case t when 'free' then 2 when 'starter' then 20 else null end;
  if a='create' then
   price:=(input->>'fee')::integer;
   if price is null or price<0 or price>1000000 or (price>0 and t='free') then raise exception 'Plan or fee not allowed' using errcode='42501';end if;
   if cap is not null and (select count(*) from st_private.test_series where institute_id=tenant and status<>'closed')>=cap then raise exception 'Plan capacity reached' using errcode='23505';end if;
   if jsonb_typeof(input->'questions') is distinct from 'array' then raise exception 'Invalid questions' using errcode='22023';end if;
   n:=jsonb_array_length(input->'questions');if n<3 or n>20 then raise exception 'Invalid count' using errcode='22023';end if;
   for q in select value from jsonb_array_elements(input->'questions') loop
    if jsonb_typeof(q) is distinct from 'object' or jsonb_typeof(q->'question') is distinct from 'string' or length(q->>'question') not between 3 and 500 or jsonb_typeof(q->'options') is distinct from 'array' or jsonb_typeof(q->'answer') is distinct from 'number' then raise exception 'Invalid question' using errcode='22023';end if;
    if jsonb_array_length(q->'options')<>3 or (q->>'answer') not in ('0','1','2') or exists(select 1 from jsonb_array_elements(q->'options') v where jsonb_typeof(v) <> 'string' or length(v#>>'{}') not between 1 and 300) then raise exception 'Invalid options' using errcode='22023';end if;
   end loop;
   insert into st_private.test_series(institute_id,batch_id,title,fee_paise,questions) values(tenant,(input->>'batch')::uuid,btrim(input->>'title'),price,input->'questions') returning id into target;
   return jsonb_build_object('id',target,'status','draft');
  end if;
  select * into s from st_private.test_series where id=(input->>'series')::uuid and institute_id=tenant for update;
  if not found then raise exception 'Series unavailable' using errcode='42501';end if;
  if a='publish' then
   if s.status<>'draft' or (s.fee_paise>0 and t='free') then raise exception 'Cannot publish' using errcode='23505';end if;
   update st_private.test_series set status='published' where id=s.id;return jsonb_build_object('status','published');
  elsif a='close' then
   if s.status='closed' then raise exception 'Already closed' using errcode='23505';end if;
   update st_private.test_series set status='closed' where id=s.id;return jsonb_build_object('status','closed');
  else
   learner:=(input->>'learner')::uuid;receipt:=(input->>'receipt')::uuid;
   if s.status<>'published' or (s.fee_paise>0 and t='free') or not exists(select 1 from public.st_learners l where l.id=learner and l.institute_id=tenant and l.batch_id=s.batch_id) then raise exception 'Enrollment denied' using errcode='42501';end if;
   if a='invoice' then
    if s.fee_paise<=0 then raise exception 'Free series requires no invoice' using errcode='22023';end if;
    select invoice_id into invoice_ref from st_private.test_fee_invoices where series_id=s.id and learner_id=learner;
    if invoice_ref is not null then return jsonb_build_object('invoice',invoice_ref);end if;
    insert into public.st_invoices(institute_id,learner_id,description,amount_paise,due_on) values(tenant,learner,'Test series: '||s.id::text,s.fee_paise,(now() at time zone 'Asia/Kolkata')::date) returning id into invoice_ref;
    insert into st_private.test_fee_invoices values(tenant,s.id,learner,invoice_ref);
    return jsonb_build_object('invoice',invoice_ref);
   end if;
   if s.fee_paise>0 then
    if receipt is null or not exists(select 1 from public.st_receipts r join public.st_invoices i on i.id=r.invoice_id and i.institute_id=r.institute_id where r.id=receipt and r.institute_id=tenant and i.learner_id=learner and r.amount_paise=s.fee_paise and exists(select 1 from st_private.test_fee_invoices fi where fi.series_id=s.id and fi.learner_id=learner and fi.invoice_id=i.id)) then raise exception 'Matching recorded fee required' using errcode='42501';end if;
   elsif receipt is not null then raise exception 'Free series must not use receipt' using errcode='22023';end if;
   insert into st_private.test_enrollments(institute_id,series_id,learner_id,receipt_id) values(tenant,s.id,learner,receipt);
   return jsonb_build_object('enrolled',true);
  end if;
 end if;
 if a in ('open','submit') then
  target:=(input->>'series')::uuid;
  select * into s from st_private.test_series where id=target for update;
  if not found or s.status<>'published' then raise exception 'Series unavailable' using errcode='42501';end if;
  -- Student must be actively linked to the enrolled learner, not merely a member.
  select z.* into e from st_private.test_enrollments z join public.st_memberships m on m.institute_id=z.institute_id and m.user_id=auth.uid() and m.active and m.role='student' join public.st_learner_access l on l.institute_id=z.institute_id and l.learner_id=z.learner_id and l.user_id=m.user_id and l.revoked_at is null and l.approved_at<=now() where z.series_id=target and z.learner_id=(input->>'learner')::uuid order by z.learner_id limit 1 for update of z;
  if not found or e.submitted_at is not null then raise exception 'No available attempt' using errcode='42501';end if;
  if a='open' then return jsonb_build_object('series',s.id,'institute',s.institute_id,'learner',e.learner_id,'title',s.title,'questions',(select jsonb_agg(jsonb_build_object('question',v->>'question','options',v->'options') order by ord) from jsonb_array_elements(s.questions) with ordinality as x(v,ord)));end if;
  if jsonb_typeof(input->'answers') is distinct from 'array' then raise exception 'Invalid answers' using errcode='22023';end if;
  if jsonb_array_length(input->'answers')<>jsonb_array_length(s.questions) or exists(select 1 from jsonb_array_elements(input->'answers') v where jsonb_typeof(v)<>'number' or v::text not in ('0','1','2')) then raise exception 'Invalid answers' using errcode='22023';end if;
  select count(*) into score_value from jsonb_array_elements(s.questions) with ordinality as x(v,ord) where v->'answer'=(input->'answers')->((ord-1)::integer);
  update st_private.test_enrollments set score=score_value,submitted_at=now() where series_id=s.id and learner_id=e.learner_id;
  return jsonb_build_object('score',score_value,'total',jsonb_array_length(s.questions));
 end if;
 raise exception 'Unknown action' using errcode='22023';
end $$;
create function public.st_test_series_action(input jsonb) returns jsonb language sql security invoker set search_path='' as $$select st_private.test_series_action(input)$$;
revoke all on function st_private.test_series_action(jsonb),public.st_test_series_action(jsonb) from public,anon,authenticated;
grant execute on function st_private.test_series_action(jsonb),public.st_test_series_action(jsonb) to authenticated;
create table st_private.institute_branding(
 institute_id uuid primary key references public.st_institutes(id),
 display_name text not null check(length(btrim(display_name)) between 2 and 80),
 headline text not null check(length(headline)<=120),
 theme text not null check(theme in ('forest','indigo','ocean','plum')),
 logo text not null default '' check(length(logo)<=42000),
 revision integer not null check(revision>0),
 updated_at timestamptz not null default now()
);
alter table st_private.institute_branding enable row level security;
revoke all on st_private.institute_branding from public,anon,authenticated;
create function st_private.brand_get(target uuid) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare own boolean; t text; result jsonb;
begin
 if not st_private.account_allowed() then raise exception 'Verified active account required' using errcode='42501';end if;
 select exists(select 1 from public.st_institutes where id=target and owner_id=auth.uid()) into own;
 if not own and not exists(select 1 from public.st_memberships where institute_id=target and user_id=auth.uid() and active) then raise exception 'Institute access denied' using errcode='42501';end if;
 t:=coalesce((select tier from st_private.institute_tiers where institute_id=target),'free');
 if t<>'enterprise' then return jsonb_build_object('enabled',false,'owner',own);end if;
 select jsonb_build_object('name',b.display_name,'headline',b.headline,'theme',b.theme,'logo',b.logo,'revision',b.revision) into result from st_private.institute_branding b where b.institute_id=target;
 return jsonb_build_object('enabled',true,'owner',own,'brand',result);
end $$;
create function st_private.brand_save(input jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare tenant uuid; ver integer; n text; h text; th text; l text; raw bytea;
begin
 if not st_private.account_allowed() then raise exception 'Verified active account required' using errcode='42501';end if;
 select id into tenant from public.st_institutes where owner_id=auth.uid() for update;
 if tenant is null or coalesce((select tier from st_private.institute_tiers where institute_id=tenant),'free')<>'enterprise' then raise exception 'Enterprise owner required' using errcode='42501';end if;
 if input is null or octet_length(input::text)>45000 then raise exception 'Invalid branding' using errcode='22023';end if;
 n:=btrim(input->>'name');h:=btrim(input->>'headline');th:=input->>'theme';l:=input->>'logo';ver:=(input->>'revision')::integer;
 if n is null or length(n) not between 2 and 80 or h is null or length(h)>120 or th is null or th not in ('forest','indigo','ocean','plum') or l is null or length(l)>42000 or ver is null or ver<0 or ver>=2147483647 then raise exception 'Invalid branding' using errcode='22023';end if;
 if l<>'' then
  if l !~ '^data:image/webp;base64,[A-Za-z0-9+/]+={0,2}$' then raise exception 'Invalid logo' using errcode='22023';end if;
  raw:=decode(substr(l,24),'base64');
  if octet_length(raw)<20 or octet_length(raw)>31500 or substring(raw from 1 for 4)<>convert_to('RIFF','UTF8') or substring(raw from 9 for 4)<>convert_to('WEBP','UTF8') then raise exception 'Invalid WebP logo' using errcode='22023';end if;
 end if;
 if ver<>coalesce((select revision from st_private.institute_branding where institute_id=tenant),0) then raise exception 'Stale brand revision' using errcode='23505';end if;
 insert into st_private.institute_branding values(tenant,n,h,th,l,ver+1,now()) on conflict(institute_id) do update set display_name=excluded.display_name,headline=excluded.headline,theme=excluded.theme,logo=excluded.logo,revision=excluded.revision,updated_at=now();
 return st_private.brand_get(tenant);
end $$;
create function public.st_brand_get(target uuid) returns jsonb language sql stable security invoker set search_path='' as $$select st_private.brand_get(target)$$;
create function public.st_brand_save(input jsonb) returns jsonb language sql security invoker set search_path='' as $$select st_private.brand_save(input)$$;
revoke all on function st_private.brand_get(uuid),st_private.brand_save(jsonb),public.st_brand_get(uuid),public.st_brand_save(jsonb) from public,anon,authenticated;
grant execute on function st_private.brand_get(uuid),st_private.brand_save(jsonb),public.st_brand_get(uuid),public.st_brand_save(jsonb) to authenticated;

commit;
