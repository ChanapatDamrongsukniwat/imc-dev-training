-- ข้อมูลตัวอย่าง:  npm run db:seed  (ลบของเดิมแล้วใส่ใหม่ทั้งหมด)
TRUNCATE registrations, courses RESTART IDENTITY CASCADE;

INSERT INTO courses (slug, title, summary, instructor, location, start_date, capacity, is_open) VALUES
  ('ai-for-office',   'AI สำหรับงานออฟฟิศ',            'ใช้ ChatGPT / Claude ช่วยเขียนอีเมล สรุปรายงาน และทำสไลด์', 'อ.สมชาย', 'ห้องอบรม 1', '2027-01-20', 30, TRUE),
  ('power-bi-basic',  'Power BI เบื้องต้น',             'ทำ dashboard จาก Excel ภายในหนึ่งวัน',                       'อ.วิภา',   'ห้องอบรม 2', '2027-03-10', 20, TRUE),
  ('n8n-automation',  'n8n Workflow Automation',          'ต่อระบบอัตโนมัติไม่ต้องเขียนโค้ด',                           'อ.ธนา',    'ออนไลน์',    '2027-02-14', 25, TRUE),
  ('python-data',     'Python for Data Analysis',         'pandas + matplotlib สำหรับคนทำงานกับข้อมูล',                  'อ.กานต์',  'ห้องอบรม 1', '2027-04-05', 15, TRUE),
  ('excel-advanced',  'Excel ขั้นสูง',                    'Pivot, XLOOKUP และ Power Query',                              'อ.วิภา',   'ห้องอบรม 2', '2026-11-15', 30, TRUE);

-- ผู้สมัครตัวอย่าง: Power BI เกือบเต็ม (17/20), Python เต็ม (15/15)
INSERT INTO registrations (course_id, full_name, email, organization)
SELECT c.id, 'ผู้สมัคร ' || g, 'user' || g || '@example.com', 'บริษัทตัวอย่าง'
FROM courses c, generate_series(1, 17) g WHERE c.slug = 'power-bi-basic';

INSERT INTO registrations (course_id, full_name, email, organization)
SELECT c.id, 'ผู้สมัคร ' || g, 'user' || g || '@example.com', 'บริษัทตัวอย่าง'
FROM courses c, generate_series(1, 15) g WHERE c.slug = 'python-data';

INSERT INTO registrations (course_id, full_name, email, organization)
SELECT c.id, 'ผู้สมัคร ' || g, 'user' || g || '@example.com', NULL
FROM courses c, generate_series(1, 4) g WHERE c.slug = 'ai-for-office';
