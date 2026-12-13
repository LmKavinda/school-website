create table profiles (id uuid primary key references auth.users on delete cascade, full_name text not null, role text not null check (role in ('admin','teacher','parent')));
create table teachers (id uuid primary key default gen_random_uuid(), profile_id uuid unique references profiles on delete set null, name text not null, subject text, phone text, email text, class_in_charge text);
create table students (id uuid primary key default gen_random_uuid(), adm_no text unique not null, name text not null, grade text, cls text, dob date, admission_date date, address text, photo_path text, father_name text, father_phone text, mother_name text, mother_phone text);
create table parent_students (parent_id uuid references profiles on delete cascade, student_id uuid references students on delete cascade, primary key (parent_id, student_id));
create table scores (id uuid primary key default gen_random_uuid(), student_id uuid not null references students on delete cascade, subject text not null, marks numeric not null, total numeric not null default 100, term text not null, year int not null);
create table attendance (student_id uuid references students on delete cascade, date date, status text not null check (status in ('present','absent')), primary key (student_id, date));
create table discipline (id uuid primary key default gen_random_uuid(), student_id uuid not null references students on delete cascade, date date not null, type text not null, note text);
create table achievements (id uuid primary key default gen_random_uuid(), student_id uuid not null references students on delete cascade, date date not null, note text not null);
create table assessment_scores (year int, area smallint, teacher_slot smallint check (teacher_slot between 0 and 3), criterion text, score smallint not null check (score between 1 and 6), primary key (year, area, teacher_slot, criterion));
create table assessment_info (year int, area smallint, teacher_slot smallint, info jsonb not null default '{}', primary key (year, area, teacher_slot));
create table school_settings (id int primary key default 1 check (id = 1), school_name text, motto text, about text, address text, phone text, email text, principal_name text, academic_year int);
create table news (id uuid primary key default gen_random_uuid(), title text not null, body text, published boolean not null default false, created_at timestamptz not null default now());
create table events (id uuid primary key default gen_random_uuid(), title text not null, event_date date not null, place text, description text, published boolean not null default false);
create table gallery (id uuid primary key default gen_random_uuid(), path text not null, caption text, created_at timestamptz not null default now());

insert into school_settings (id, school_name, motto, address, phone, email, academic_year)
values (1, 'Vidyaloka Central School', 'දැනුම ජීවිතයේ ආලෝකය', 'No. 1, School Road, Colombo', '011-2345678', 'info@vidyaloka.lk', 2026);
