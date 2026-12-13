-- Summary figures for the dashboard. Safe to run more than once.
-- security invoker: the access rules still apply, so a teacher gets figures for their own class only.
create or replace function dashboard_summary() returns jsonb
language sql stable security invoker set search_path = public as $$
  select jsonb_build_object(
    'students', (select count(*) from students),
    'teachers', (select count(*) from teachers),
    'attendance', (select coalesce(round(100.0 * count(*) filter (where status = 'present') / nullif(count(*), 0)), 0) from attendance),
    'score', (select coalesce(round(avg(marks * 100.0 / nullif(total, 0))), 0) from scores),
    'disciplineCount', (select count(*) from discipline),
    'achievementCount', (select count(*) from achievements),
    'discipline', (select coalesce(jsonb_agg(x), '[]') from (
        select d.id, s.name, d.note, d.type, d.date from discipline d join students s on s.id = d.student_id
        order by d.date desc limit 5) x),
    'achievements', (select coalesce(jsonb_agg(x), '[]') from (
        select a.id, s.name, a.note, a.date from achievements a join students s on s.id = a.student_id
        order by a.date desc limit 5) x),
    'lowAttendance', (select coalesce(jsonb_agg(x order by x.pct, x.name), '[]') from (
        select s.id, s.name, concat(s.grade, s.cls) as class,
               count(*) filter (where a.status = 'present') as present,
               count(*) filter (where a.status = 'absent') as absent,
               round(100.0 * count(*) filter (where a.status = 'present') / count(*)) as pct
        from students s join attendance a on a.student_id = s.id
        group by s.id
        having 100.0 * count(*) filter (where a.status = 'present') / count(*) < 75) x)
  )
$$;
revoke execute on function dashboard_summary() from public, anon;
grant execute on function dashboard_summary() to authenticated;
