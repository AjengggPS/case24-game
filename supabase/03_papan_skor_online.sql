-- CASE:24 v1.3: optional online PRACTICE leaderboard. No existing tables or policies are removed.
-- Run once after schema.sql and 02_database_tambahan.sql. Scores remain client-supplied, unverified.
begin;
create or replace function public.case24_practice_board(p_level integer default 0)
returns table(rank bigint,nickname text,total_score bigint,total_duration_seconds bigint)
language sql stable security definer set search_path = ''
as $$
  with results as (
    select p.user_id, p.nickname, sum(r.score)::bigint as score,
           sum(r.duration_seconds)::bigint as duration
    from public.profiles p join public.level_results r on r.user_id=p.user_id
    where p.show_on_leaderboard and r.completed
      and p_level between 0 and 3 and (p_level=0 or r.level_id=p_level)
      and r.score between 0 and 1000 and r.duration_seconds between 0 and 86400
    group by p.user_id,p.nickname
    having count(*)=case when p_level=0 then 3 else 1 end
  )
  select dense_rank() over(order by results.score desc,results.duration asc),
         results.nickname,results.score,results.duration
  from results
  where (select auth.uid()) is not null
  order by results.score desc,results.duration asc,results.nickname
  limit 50;
$$;
revoke all on function public.case24_practice_board(integer) from public, anon, authenticated;
grant execute on function public.case24_practice_board(integer) to authenticated;
commit;
