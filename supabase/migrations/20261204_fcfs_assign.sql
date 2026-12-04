-- 2026-12-04 아파트 선착순 참여 고객등록: 담당자 순번 배정·등록 문자 (edge function arkone-fcfs-submit)
-- 담당자 명단은 arkone_config.fcfs_staff_roster(쉼표 구분 이름)에만 넣는다. 저장소에는 적지 않는다.
alter table public.arkone_prereg
  add column if not exists fcfs_at timestamptz,
  add column if not exists fcfs_count integer not null default 0,
  add column if not exists assigned_staff text,
  add column if not exists assigned_at timestamptz;

create index if not exists arkone_prereg_fcfs_at_idx on public.arkone_prereg (fcfs_at) where fcfs_at is not null;

create sequence if not exists public.arkone_fcfs_assign_seq;
revoke all on sequence public.arkone_fcfs_assign_seq from anon, authenticated;

-- 행 하나에 담당자 1명을 순번으로 배정한다. 이미 배정된 행은 그대로 돌려준다. 명단이 비어 있으면 null.
create or replace function public.arkone_fcfs_assign(p_id uuid)
returns text
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_staff text;
  v_names text[];
  v_n bigint;
begin
  select assigned_staff into v_staff from public.arkone_prereg where id = p_id for update;
  if not found then return null; end if;
  if coalesce(v_staff, '') <> '' then return v_staff; end if;
  select coalesce(array_agg(n order by ord), '{}') into v_names
    from (
      select btrim(x) as n, ord
      from unnest(string_to_array(coalesce((select value from public.arkone_config where key = 'fcfs_staff_roster'), ''), ',')) with ordinality as t(x, ord)
    ) s
    where n <> '';
  if coalesce(array_length(v_names, 1), 0) = 0 then return null; end if;
  v_n := nextval('public.arkone_fcfs_assign_seq');
  v_staff := v_names[((v_n - 1) % array_length(v_names, 1)) + 1];
  update public.arkone_prereg set assigned_staff = v_staff, assigned_at = now() where id = p_id;
  return v_staff;
end;
$$;

revoke all on function public.arkone_fcfs_assign(uuid) from public, anon, authenticated;
grant execute on function public.arkone_fcfs_assign(uuid) to service_role;

-- 설정 기본값(문자는 꺼진 상태로 시작). 이미 있으면 건드리지 않는다.
insert into public.arkone_config (key, value) values
  ('fcfs_sms_enabled', 'false'),
  ('fcfs_sms_text', ''),
  ('fcfs_sms_test_phones', ''),
  ('fcfs_staff_roster', '')
on conflict (key) do nothing;
