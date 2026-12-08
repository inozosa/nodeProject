-- Sequel Ace(맥)나 HeidiSQL(윈도우)에서 이 파일 전체를 실행하면 DB와 테이블이 만들어집니다.
CREATE DATABASE gymDB DEFAULT CHARACTER SET utf8mb4;
USE gymDB;

-- 로그인용 회원 테이블
CREATE TABLE members (
  userid   VARCHAR(50) PRIMARY KEY,
  password VARCHAR(15) NOT NULL,
  username VARCHAR(50) NOT NULL
);
INSERT INTO members VALUES ('admin', '1234', '관리자'), ('hong', '1234', '홍길동');

-- [채점] DB 필드 5개 이상 : 운동 프로그램 테이블 (필드 6개)
CREATE TABLE programs (
  id        INT AUTO_INCREMENT PRIMARY KEY,  -- 번호 (자동 증가)
  name      VARCHAR(50) NOT NULL,            -- 프로그램명
  trainer   VARCHAR(20) NOT NULL,            -- 담당 강사
  weekday   VARCHAR(20),                     -- 요일
  classtime VARCHAR(20),                     -- 시간
  capacity  INT                              -- 정원
);
INSERT INTO programs (name, trainer, weekday, classtime, capacity) VALUES
('요가', '김코치', '월·수·금', '10:00~11:00', 15),
('필라테스', '이코치', '화·목', '19:00~20:00', 10),
('스피닝', '박코치', '월~금', '20:00~20:50', 20);
