# School website starter

Public page (school details, news, events, gallery, contacts), login, and a students dashboard.

## Setup
1. Create a Supabase project. In the SQL Editor run `supabase/01_tables.sql`, then `supabase/02_security.sql`, then `supabase/03_dashboard.sql`. Use a fresh project; the first two run once.
   Optional, test projects only: `supabase/sample_data.sql` adds sample records.
2. Authentication settings: turn off public sign-ups.
3. Authentication > Users: add each user. Then add their role (replace the UUID):
   ```sql
   insert into profiles values ('USER-UUID', 'Principal', 'admin');
   -- a teacher also needs a row linking them to a class
   insert into profiles values ('USER-UUID', 'Mr. Ajith Fernando', 'teacher');
   insert into teachers (profile_id, name, class_in_charge) values ('USER-UUID', 'Mr. Ajith Fernando', '10A');
   -- a parent is linked to their child
   insert into profiles values ('USER-UUID', 'Sunil Perera', 'parent');
   insert into parent_students select 'USER-UUID', id from students where adm_no = '2024001';
   ```
4. Copy `.env.example` to `.env.local` and fill in your project URL and publishable key.
5. `npm install` then `npm run dev`.

## Public page content
Until the admin editor is built, add content in the Supabase dashboard:
- `school_settings`: name, motto, about, principal, contacts
- `news`, `events`: tick `published` to show a row (events in the past are hidden)
- Gallery: upload to the `gallery` storage bucket, then add a `gallery` row with the file's path

## Deploy (Cloudflare Pages)
Build command `npm run build`, output `dist`, and the two `VITE_` variables.

## Not built yet
Admin editor for news/events/gallery, teachers, attendance, marks, discipline, achievements, quality assessment, PDF/Excel export.
