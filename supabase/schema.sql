-- 공부 기록 테이블. Supabase의 SQL Editor에 전체를 붙여넣고 한 번만 실행한다.
create table public.study_logs (
  id bigint generated always as identity primary key,
  subject text not null,                          -- 과목
  title text not null,                            -- 제목
  content text not null,                          -- 배운 내용
  minutes integer not null check (minutes > 0),   -- 공부 시간(분)
  created_at timestamptz not null default now()   -- 등록 시각(자동)
);

-- 로그인 기능이 없는 연습용 앱이라 누구나 읽고 쓸 수 있게 연다.
-- 개인정보나 중요한 내용은 저장하지 않는다.
alter table public.study_logs enable row level security;

create policy "누구나 읽고 쓰기 (연습용)"
  on public.study_logs
  for all
  to anon
  using (true)
  with check (true);

grant select, insert, update, delete on public.study_logs to anon;

-- 연결 확인용 예시 데이터
insert into public.study_logs (subject, title, content, minutes) values
  ('React', '라우팅 배우기', 'Route와 Link로 페이지를 나누었다.', 60),
  ('Supabase', '테이블 만들기', 'SQL로 study_logs 테이블을 만들었다.', 30);
