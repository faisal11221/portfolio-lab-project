CREATE DATABASE IF NOT EXISTS portfolio_db;

USE portfolio_db;

CREATE TABLE page_content (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100),
    title VARCHAR(100),
    about_me TEXT,
    project_1 VARCHAR(150),
    project_2 VARCHAR(150),
    profile_image VARCHAR(150)
);

CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    skill_name VARCHAR(100)
);

INSERT INTO page_content (
    full_name,
    title,
    about_me,
    project_1,
    project_2,
    profile_image
)
VALUES (
    'Faisal Saud Alfayez',
    'Software Engineering Student',
    'Motivated Software Engineering student with knowledge in web development and 
    software design. Experienced in developing academic and personal projects using
     HTML, CSS, JavaScript, PHP, and MySQL. Skilled in problem-solving, teamwork, and learning new technologies quickly.
      Passionate about improving technical skills and gaining practical experience in the field of software engineering and modern technology.
',
    'Portfolio Website',
    'Student Management System',
    'images/profile.jpg'
);

INSERT INTO skills (skill_name) VALUES
('HTML'),
('CSS'),
('JavaScript'),
('PHP'),
('MySQL'),
('Responsive Design');
('Java');