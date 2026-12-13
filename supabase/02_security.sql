create function my_role() returns text language sql stable security definer set search_path = '' as $$ select role from public.profiles where id = (select auth.uid()) $$;
-- students in the signed-in teacher's own class ('10A' matches grade 10, class A)
create function my_class_students() returns setof uuid
language sql stable security definer set search_path = '' as $$
  select s.id from public.students s
  join public.teachers t
    on upper(replace(t.class_in_charge, ' ', '')) = upper(replace(s.grade || s.cls, ' ', ''))
  where t.profile_id = (select auth.uid()) and public.my_role() = 'teacher'
$$;

do $$
declare t text;
begin
  foreach t in array array['profiles','teachers','students','parent_students','scores','attendance','discipline','achievements','assessment_scores','assessment_info','school_settings','news','events','gallery']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('grant select, insert, update, delete on %I to authenticated', t);
    execute format('grant all on %I to service_role', t);
    execute format('create policy admin_all on %I for all to authenticated using (my_role() = ''admin'') with check (my_role() = ''admin'')', t);
  end loop;
  foreach t in array array['scores','attendance','discipline','achievements']
  loop
    execute format('create policy teacher_all on %I for all to authenticated using (student_id in (select my_class_students())) with check (student_id in (select my_class_students()))', t);
    execute format('create policy parent_read on %I for select to authenticated using (student_id in (select student_id from parent_students where parent_id = auth.uid()))', t);
  end loop;
  foreach t in array array['assessment_scores','assessment_info']
  loop
    execute format('create policy teacher_read on %I for select to authenticated using (my_role() = ''teacher'')', t);
  end loop;
end $$;
create policy own_profile on profiles for select to authenticated using (id = auth.uid());
create policy own_links on parent_students for select to authenticated using (parent_id = auth.uid());
create policy parent_child on students for select to authenticated using (id in (select student_id from parent_students where parent_id = auth.uid()));
create policy teacher_own on teachers for select to authenticated using (profile_id = auth.uid());
create policy teacher_class on students for select to authenticated using (id in (select my_class_students()));

-- public page
grant select on school_settings, news, events, gallery to anon;
create policy public_settings on school_settings for select using (true);
create policy public_news on news for select using (published);
create policy public_events on events for select using (published);
create policy public_gallery on gallery for select using (true);

-- gallery photos: anyone can view by URL, only the admin can upload or remove
insert into storage.buckets (id, name, public) values ('gallery', 'gallery', true);
create policy admin_gallery_files on storage.objects for all to authenticated
  using (bucket_id = 'gallery' and public.my_role() = 'admin')
  with check (bucket_id = 'gallery' and public.my_role() = 'admin');
