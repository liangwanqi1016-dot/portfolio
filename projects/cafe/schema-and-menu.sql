-- 카페 주문 및 결제 관리 DB / PostgreSQL
-- UTF-8. 전체 실행은 새 스키마 cafe_course 안에서만 수행합니다.
-- 기존 스키마가 있으면 CREATE SCHEMA에서 중단합니다. DROP/초기화 없음.
-- 상품코드/상품명: 2025년 10월 판매기록표. 29종을 선정한 수업용 부분집합.
-- 가격, 유료 옵션 여부/금액, 할인 규칙, 회원, 주문은 가상 예제입니다.
-- 알레르기는 검증되지 않은 교육용 가정이며 실제 고객 안내용이 아닙니다.
-- 2026년 주문은 2025년 판매내역 복원이 아니라 합성 데이터입니다.
BEGIN;
CREATE SCHEMA cafe_course;
SET LOCAL search_path TO cafe_course, public;
CREATE TABLE 회원 (
 회원ID varchar(20) PRIMARY KEY, 비밀번호 varchar(60) NOT NULL,
 이름 varchar(20) NOT NULL, 전화번호 varchar(13) NOT NULL UNIQUE,
 닉네임 varchar(20) NOT NULL, 가입일 date NOT NULL DEFAULT CURRENT_DATE);
CREATE TABLE 메뉴 (
 메뉴ID varchar(10) PRIMARY KEY, 메뉴명 varchar(50) NOT NULL UNIQUE,
 카테고리 varchar(10) NOT NULL CHECK (카테고리 IN ('음료','디저트')),
 가격 integer NOT NULL CHECK (가격>0),
 판매여부 varchar(4) NOT NULL DEFAULT '판매중' CHECK (판매여부 IN ('판매중','판매중지')));
CREATE TABLE 메뉴알레르기 (
 메뉴ID varchar(10) REFERENCES 메뉴 ON DELETE CASCADE,
 알레르기성분 varchar(20), PRIMARY KEY (메뉴ID,알레르기성분));
CREATE TABLE 옵션 (
 옵션ID varchar(10) PRIMARY KEY, 옵션명 varchar(30) NOT NULL UNIQUE,
 추가금액 integer NOT NULL CHECK (추가금액>0));
CREATE TABLE 주문 (
 주문번호 integer PRIMARY KEY, 주문일시 timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
 주문경로 varchar(5) NOT NULL CHECK (주문경로 IN ('앱','키오스크')),
 주문방식 varchar(2) NOT NULL CHECK (주문방식 IN ('매장','포장')),
 회원ID varchar(20) REFERENCES 회원,
 CHECK (주문경로 <> '앱' OR 회원ID IS NOT NULL));
CREATE TABLE 주문상세 (
 주문번호 integer REFERENCES 주문 ON DELETE CASCADE,
 순번 smallint CHECK (순번>0), 메뉴ID varchar(10) NOT NULL REFERENCES 메뉴,
 수량 integer NOT NULL CHECK (수량>0), 단가 integer NOT NULL CHECK (단가>=0),
 PRIMARY KEY (주문번호,순번), CHECK (단가<>0 OR 수량=1));
CREATE TABLE 주문상세옵션 (
 주문번호 integer, 순번 smallint, 옵션ID varchar(10) REFERENCES 옵션,
 적용추가금액 integer NOT NULL CHECK (적용추가금액>0),
 PRIMARY KEY (주문번호,순번,옵션ID),
 FOREIGN KEY (주문번호,순번) REFERENCES 주문상세 ON DELETE CASCADE);
CREATE TABLE 결제 (
 결제번호 integer PRIMARY KEY, 주문번호 integer NOT NULL UNIQUE REFERENCES 주문,
 결제수단 varchar(10) NOT NULL CHECK (결제수단 IN ('카드','간편결제','현금','스탬프')),
 결제금액 integer NOT NULL CHECK (결제금액>=0), 승인일시 timestamp NOT NULL);
CREATE TABLE 할인정보 (
 할인ID varchar(10) PRIMARY KEY, 할인명 varchar(30) NOT NULL,
 할인유형 varchar(10) NOT NULL CHECK (할인유형 IN ('쿠폰','제휴멤버십')),
 할인방식 varchar(2) NOT NULL CHECK (할인방식 IN ('정액','정률')),
 할인값 integer NOT NULL CHECK (할인값>0),
 CHECK (할인방식<>'정률' OR 할인값<=100));
CREATE TABLE 결제할인 (
 결제번호 integer REFERENCES 결제, 할인ID varchar(10) REFERENCES 할인정보,
 할인금액 integer NOT NULL CHECK (할인금액>0), PRIMARY KEY (결제번호,할인ID));

INSERT INTO 메뉴 VALUES
('008903','(아이스)아메리카노','음료',2000,'판매중'),
('008904','(핫)아메리카노','음료',2000,'판매중'),
('008905','(아이스)카페라떼','음료',3500,'판매중'),
('008906','(핫)카페라떼','음료',3500,'판매중'),
('008909','(아이스)바닐라딥라떼','음료',3500,'판매중'),
('008910','(핫)바닐라딥라떼','음료',3500,'판매중'),
('008911','(아이스)헤이즐넛딥라떼','음료',3500,'판매중'),
('008917','(아이스)연유라떼','음료',3500,'판매중'),
('008919','(아이스)카라멜마끼아또','음료',3500,'판매중'),
('008921','(아이스)카페모카','음료',3500,'판매중'),
('006995','콜드브루','음료',3500,'판매중'),
('006997','바닐라크림콜드브루','음료',3500,'판매중'),
('007015','딸기요거트스무디','음료',3500,'판매중'),
('007016','블루베리요거트스무디','음료',3500,'판매중'),
('007028','밀크쉐이크','음료',3500,'판매중'),
('008967','쿠키앤크림프라페','음료',3500,'판매중'),
('008968','자바칩프라페','음료',3500,'판매중'),
('008983','복숭아아이스티','음료',3500,'판매중'),
('007001','딸기라떼','음료',3500,'판매중'),
('007005','(아이스)초코라떼','음료',3500,'판매중'),
('007006','(핫)초코라떼','음료',3500,'판매중'),
('007009','흑설탕버블티','음료',3500,'판매중'),
('008987','(아이스)말차라떼','음료',3500,'판매중'),
('001029','치즈빵빵','디저트',3000,'판매중'),
('001031','커피콩빵','디저트',3000,'판매중'),
('003895','플레인크로플','디저트',3000,'판매중'),
('003914','호두과자','디저트',3000,'판매중'),
('005631','고메소금빵','디저트',3000,'판매중'),
('006476','스윗크룽지','디저트',3000,'판매중');

INSERT INTO 옵션 VALUES
('007256','다크 샷추가(+2샷)',500),
('008999','시그니처샷추가(+2샷)',500),
('004026','바닐라시럽 추가',500),
('004027','헤이즐넛시럽 추가',500),
('007224','휘핑추가',500),
('007225','아이스크림추가(바닐라)',1000),
('007226','버블(타피오카펄)추가',700),
('007227','화이트펄추가',700),
('007505','점보사이즈',1000);


COMMIT;
