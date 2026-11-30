-- Additive migration. Existing series stay untimed. No direct table permissions granted.
begin;
alter table st_private.test_series add column if not exists duration_minutes integer not null default 0 check(duration_minutes=0 or duration_minutes between 5 and 240);
alter table st_private.test_enrollments add column if not exists started_at timestamptz;
create table if not exists st_private.paper_import_usage(institute_id uuid not null references public.st_institutes(id),day date not null,used integer not null check(used between 1 and 5),primary key(institute_id,day));
alter table st_private.paper_import_usage enable row level security;
revoke all on st_private.paper_import_usage from public,anon,authenticated;
create or replace function st_private.test_series_action(input jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare a text:=input->>'action'; tenant uuid; target uuid; learner uuid; receipt uuid; t text; rev integer; cap integer; price integer; n integer; score_value integer; invoice_ref uuid; page_offset integer:=0; s st_private.test_series%rowtype; e st_private.test_enrollments%rowtype; q jsonb; duration integer; deadline_value timestamptz; started_value timestamptz;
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
 if a='import_allow' then
  if tenant is null then raise exception 'Institute owner required' using errcode='42501';end if;
  if coalesce((select tier from st_private.institute_tiers where institute_id=tenant),'free')='free' then raise exception 'Paid plan required' using errcode='42501';end if;
  insert into st_private.paper_import_usage(institute_id,day,used) values(tenant,(clock_timestamp() at time zone 'UTC')::date,1) on conflict(institute_id,day) do update set used=st_private.paper_import_usage.used+1 where st_private.paper_import_usage.used<5;
  if not found then raise exception 'Daily import quota reached' using errcode='22023';end if;
  return jsonb_build_object('allowed',true);
 end if;
 if a='analytics' then
  if tenant is null then raise exception 'Institute owner required' using errcode='42501';end if;
  return jsonb_build_object('series',(select coalesce(jsonb_agg(to_jsonb(x) order by x.created_at desc),'[]'::jsonb) from (select ts.id,ts.title,ts.status,ts.created_at,jsonb_array_length(ts.questions) question_count,count(z.learner_id)::integer enrolled,count(z.submitted_at)::integer submitted,round(avg(z.score)*100/jsonb_array_length(ts.questions),1) average_percent,min(z.score) lowest_score,max(z.score) highest_score from st_private.test_series ts left join st_private.test_enrollments z on z.series_id=ts.id and z.institute_id=ts.institute_id where ts.institute_id=tenant group by ts.id order by ts.created_at desc limit 100) x));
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
    if jsonb_array_length(q->'options') not in (3,4) or (q->>'answer') not in ('0','1','2','3') or (q->>'answer')::integer>=jsonb_array_length(q->'options') or exists(select 1 from jsonb_array_elements(q->'options') v where jsonb_typeof(v) <> 'string' or length(v#>>'{}') not between 1 and 300) then raise exception 'Invalid options' using errcode='22023';end if;
   end loop;
   duration:=coalesce((input->>'duration_minutes')::integer,0);
   if duration<>0 and (duration<5 or duration>240) then raise exception 'Invalid duration' using errcode='22023';end if;
   insert into st_private.test_series(institute_id,batch_id,title,fee_paise,questions,duration_minutes) values(tenant,(input->>'batch')::uuid,btrim(input->>'title'),price,input->'questions',duration) returning id into target;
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
  if a='open' then
   started_value:=e.started_at;
   if started_value is null then
    started_value:=clock_timestamp();
    update st_private.test_enrollments set started_at=started_value where series_id=s.id and learner_id=e.learner_id;
   end if;
   deadline_value:=case when s.duration_minutes>0 then started_value+make_interval(mins=>s.duration_minutes) else null end;
   if deadline_value is not null and clock_timestamp()>=deadline_value then raise exception 'Attempt deadline expired' using errcode='22023';end if;
   return jsonb_build_object('series',s.id,'institute',s.institute_id,'learner',e.learner_id,'title',s.title,'started_at',started_value,'deadline',deadline_value,'server_now',clock_timestamp(),'questions',(select jsonb_agg(jsonb_build_object('question',v->>'question','options',v->'options') order by ord) from jsonb_array_elements(s.questions) with ordinality as x(v,ord)));
  end if;
  if s.duration_minutes>0 and (e.started_at is null or clock_timestamp()>=e.started_at+make_interval(mins=>s.duration_minutes)) then raise exception 'Attempt deadline expired or not started' using errcode='22023';end if;
  if jsonb_typeof(input->'answers') is distinct from 'array' then raise exception 'Invalid answers' using errcode='22023';end if;
  if jsonb_array_length(input->'answers')<>jsonb_array_length(s.questions) or exists(select 1 from jsonb_array_elements(input->'answers') v where jsonb_typeof(v)<>'number' or v::text not in ('0','1','2','3')) then raise exception 'Invalid answers' using errcode='22023';end if;
  if exists(select 1 from jsonb_array_elements(s.questions) with ordinality as x(v,ord) where ((input->'answers')->>((ord-1)::integer))::integer>=jsonb_array_length(v->'options')) then raise exception 'Invalid option' using errcode='22023';end if;
  select count(*) into score_value from jsonb_array_elements(s.questions) with ordinality as x(v,ord) where v->'answer'=(input->'answers')->((ord-1)::integer);
  update st_private.test_enrollments set score=score_value,submitted_at=now() where series_id=s.id and learner_id=e.learner_id;
  return jsonb_build_object('score',score_value,'total',jsonb_array_length(s.questions));
 end if;
 raise exception 'Unknown action' using errcode='22023';
end $$;

commit;
