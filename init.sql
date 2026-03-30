CREATE DATABASE IF NOT EXISTS devops_db;
USE devops_db;
CREATE TABLE IF NOT EXISTS student (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(255),
    student_id VARCHAR(20),
    class_name VARCHAR(50)
);
INSERT INTO student (fullname, student_id, class_name) 
VALUES ('Lê Tuấn Anh', 'MSSV_CUA_BAN', 'LOP_CUA_BAN');
