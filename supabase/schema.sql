-- 공부 기록 테이블. Supabase의 SQL Editor에 전체를 붙여넣고 한 번만 실행한다.
create table public.study_logs (
  id bigint generated always as identity primary key,
  subject text not null,                          -- 과목
  title text not null,                            -- 제목
  content text not null,                          -- 배운 내용
  minutes integer not null check (minutes > 0),   -- 공부 시간(분)
  created_at timestamptz not null default now()   -- 등록 시각(자동)
);

-- 보기는 누구나, 쓰기/고치기/지우기는 로그인한 사람만 할 수 있게 한다.
-- anon: 로그인하지 않은 사람, authenticated: 로그인한 사람
alter table public.study_logs enable row level security;

create policy "보기는 누구나"
  on public.study_logs
  for select
  to anon, authenticated
  using (true);

create policy "쓰기는 로그인한 사람만"
  on public.study_logs
  for all
  to authenticated
  using (true)
  with check (true);

grant select on public.study_logs to anon;
grant select, insert, update, delete on public.study_logs to authenticated;

-- 연결 확인용 예시 데이터
insert into public.study_logs (subject, title, content, minutes) values
  ('React', '라우팅 배우기', 'Route와 Link로 페이지를 나누었다.', 60),
  ('Supabase', '테이블 만들기', 'SQL로 study_logs 테이블을 만들었다.', 30);
