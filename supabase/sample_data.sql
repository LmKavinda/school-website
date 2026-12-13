-- TEST PROJECT ONLY. Sample records from the old HTML page. Running it twice adds nothing.
do $$
begin
if exists (select 1 from students where adm_no = '2024001') then
  raise notice 'Sample data is already there'; return;
end if;
insert into teachers (name, subject, phone, email, class_in_charge) values
  ('Mr. Ajith Fernando','Mathematics','0777890123','ajith@school.lk','10A'),
  ('Mrs. Dilani Jayawardena','Science','0718901234','dilani@school.lk','11B');
insert into students (adm_no, name, grade, cls, dob, admission_date, address, father_name, father_phone, mother_name, mother_phone) values
  ('2024001','Kasun Perera','10','A','2009-03-15','2024-01-05','12, Kandy Rd, Colombo 10','Sunil Perera','0771234567','Kamala Perera','0712345678'),
  ('2024002','Nimasha Silva','10','A','2009-07-22','2024-01-05','5, Galle Rd, Matara','Rohan Silva','0763456789','Priyanka Silva','0714567890'),
  ('2024003','Tharindu Bandara','11','B','2008-11-08','2024-01-06','Peradeniya, Kandy','Bandara Mudalige','0755678901','Renuka Bandara','0716789012'),
  ('2024004','Dilani Rathnayake','11','B','2008-05-30','2024-01-06','Nugegoda, Colombo','Pradeep Rathnayake','0779012345','Sandya Rathnayake','0770123456');
insert into scores (student_id, subject, marks, total, term, year)
select s.id, v.subject, v.marks, v.total, v.term, v.year::int from (values
  ('2024001','Mathematics',88,100,'Term 1','2025'),
  ('2024001','Science',75,100,'Term 1','2025'),
  ('2024001','Sinhala',82,100,'Term 1','2025'),
  ('2024002','Mathematics',95,100,'Term 1','2025'),
  ('2024002','Science',90,100,'Term 1','2025'),
  ('2024003','Mathematics',62,100,'Term 1','2025'),
  ('2024003','Science',70,100,'Term 1','2025'),
  ('2024004','Mathematics',78,100,'Term 1','2025')
) v(adm, subject, marks, total, term, year) join students s on s.adm_no = v.adm;
insert into attendance (student_id, date, status)
select s.id, v.date::date, v.status from (values
  ('2024001','2025-01-02','present'),
  ('2024001','2025-01-03','present'),
  ('2024001','2025-01-06','absent'),
  ('2024001','2025-01-07','present'),
  ('2024001','2025-01-08','present'),
  ('2024001','2025-01-09','present'),
  ('2024001','2025-01-10','absent'),
  ('2024001','2025-01-13','present'),
  ('2024002','2025-01-02','present'),
  ('2024002','2025-01-03','present'),
  ('2024002','2025-01-06','present'),
  ('2024002','2025-01-07','present'),
  ('2024002','2025-01-08','present'),
  ('2024002','2025-01-09','present'),
  ('2024002','2025-01-10','present'),
  ('2024002','2025-01-13','present'),
  ('2024003','2025-01-02','present'),
  ('2024003','2025-01-03','absent'),
  ('2024003','2025-01-06','absent'),
  ('2024003','2025-01-07','present'),
  ('2024003','2025-01-08','absent'),
  ('2024003','2025-01-09','present'),
  ('2024003','2025-01-10','absent'),
  ('2024003','2025-01-13','present'),
  ('2024004','2025-01-02','present'),
  ('2024004','2025-01-03','present'),
  ('2024004','2025-01-06','present'),
  ('2024004','2025-01-07','absent'),
  ('2024004','2025-01-08','present'),
  ('2024004','2025-01-09','present'),
  ('2024004','2025-01-10','present'),
  ('2024004','2025-01-13','present')
) v(adm, date, status) join students s on s.adm_no = v.adm;
insert into discipline (student_id, date, type, note)
select s.id, v.date::date, v.type, v.note from (values
  ('2024001','2025-01-10','warning','Late to class repeatedly'),
  ('2024003','2025-01-20','serious','Bullying incident reported')
) v(adm, date, type, note) join students s on s.adm_no = v.adm;
insert into achievements (student_id, date, note)
select s.id, v.date::date, v.note from (values
  ('2024001','2025-02-15','1st Place - Mathematics Olympiad'),
  ('2024002','2025-02-20','Best Student Award - Term 1'),
  ('2024004','2025-03-01','Excellent artwork - Art Exhibition')
) v(adm, date, note) join students s on s.adm_no = v.adm;
end $$;
