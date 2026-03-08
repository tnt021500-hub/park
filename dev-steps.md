# 🎮 박태성 포트폴리오 — 단계별 개발 가이드

> 각 STEP은 하나의 **독립적인 작업 단위**입니다.  
> 순서대로 하나씩 진행하며, 각 STEP 완료 후 동작을 확인한 뒤 다음으로 넘어가세요.

---

## 전체 진행 현황

| STEP | 제목 | 상태 |
|:----:|------|:----:|
| 01 | Prisma 설치 & DB 초기 설정 | ⬜ |
| 02 | DB 스키마 정의 & 시드 데이터 | ⬜ |
| 03 | 디렉토리 구조 재편 & 네비게이션 | ⬜ |
| 04 | 하드코딩 데이터 → DB 연동 | ⬜ |
| 05 | About(소개) 페이지 | ⬜ |
| 06 | NextAuth 인증 시스템 | ⬜ |
| 07 | 관리자 대시보드 레이아웃 | ⬜ |
| 08 | 방명록 API & 페이지 | ⬜ |
| 09 | 프로젝트 갤러리 API & 페이지 | ⬜ |
| 10 | 관리자 콘텐츠 관리 UI | ⬜ |
| 11 | 블로그 시스템 (MDX) | ⬜ |
| 12 | 이미지 업로드 시스템 | ⬜ |
| 13 | 방문자 통계 & 대시보드 | ⬜ |
| 14 | SEO & 성능 최적화 & 배포 준비 | ⬜ |

---

## STEP 01 — Prisma 설치 & DB 초기 설정

### 목표
Prisma ORM을 설치하고 SQLite 데이터베이스를 연결합니다.

### 작업 내용
1. Prisma 패키지 설치 (`prisma`, `@prisma/client`)
2. `prisma/schema.prisma` 파일 생성 (SQLite 기본 설정)
3. `lib/prisma.ts` — Prisma 클라이언트 싱글톤 생성
4. `.env` 파일 생성 (`DATABASE_URL` 설정)
5. `.env`를 `.gitignore`에 추가
6. `npx prisma init` 또는 수동으로 초기 설정

### 완료 기준
- `npx prisma generate` 명령이 에러 없이 실행됨
- `lib/prisma.ts`에서 PrismaClient를 import 할 수 있음

### 개발 프롬프트
```
Prisma ORM을 설치하고 초기 설정해줘.

구체적으로:
1. prisma와 @prisma/client를 pnpm으로 설치
2. prisma/schema.prisma 파일 생성 (provider: sqlite, url: env("DATABASE_URL"))
3. lib/prisma.ts에 PrismaClient 싱글톤 패턴으로 생성
   - 개발 환경에서 hot reload 시 연결이 중복되지 않도록 globalThis 활용
4. .env 파일에 DATABASE_URL="file:./dev.db" 설정
5. .gitignore에 .env와 prisma/dev.db 추가
6. prisma generate 실행해서 정상 동작 확인
```

---

## STEP 02 — DB 스키마 정의 & 시드 데이터

### 목표
모든 데이터 모델을 정의하고, 현재 하드코딩된 데이터를 시드로 넣습니다.

### 작업 내용
1. `prisma/schema.prisma`에 모델 정의:
   - `Profile` — 프로필 정보
   - `ValueCard` — 가치관/취미 카드
   - `SocialLink` — 소셜 링크
   - `Project` — 프로젝트
   - `Post` — 블로그 게시글
   - `GuestbookEntry` — 방명록
   - `PageView` — 페이지뷰 통계
2. `prisma/seed.ts` — 현재 하드코딩 데이터를 시드로 작성
3. `package.json`에 prisma seed 스크립트 추가
4. DB 마이그레이션 실행

### 완료 기준
- `npx prisma migrate dev` 성공
- `npx prisma db seed` 로 시드 데이터 투입 완료
- `npx prisma studio`에서 데이터 확인 가능

### 개발 프롬프트
```
Prisma DB 스키마를 정의하고 시드 데이터를 넣어줘.

prisma/schema.prisma에 아래 모델들을 추가해줘:
- Profile: id, name, nameEn, headline, subtitle, statusText, level, avatarUrl, bio, updatedAt
- ValueCard: id, icon, title, description, color, order, createdAt, updatedAt
- SocialLink: id, platform, url, label, icon, order, isActive, createdAt
- Project: id, title, description, content, imageUrl, tags, demoUrl, sourceUrl, isFeatured, order, createdAt, updatedAt
- Post: id, title, slug(unique), summary, content, tags, coverImage, isPublished, viewCount, publishedAt, createdAt, updatedAt
- GuestbookEntry: id, nickname, message, emoji, ipHash, isVisible, createdAt
- PageView: id, path, userAgent, referer, createdAt

그리고 prisma/seed.ts를 만들어서 현재 하드코딩된 데이터를 시드로 넣어줘:
- Profile: name="박태성", nameEn="Park Tae-sung", headline="행복을 설계하는 게이머", subtitle="13년생 중학생", level=13, statusText="접속 중", avatarUrl="(현재 hero.tsx의 이미지 URL)"
- ValueCard 4개: 수학/영어 학원, 인생의 목표, 최애 동물 카피바라, 소확행 (hero.tsx와 value-cards.tsx에서 가져오기)
- SocialLink 1개: Instagram @tnt.tsung

package.json에 "prisma": { "seed": "tsx prisma/seed.ts" } 추가하고
tsx 패키지도 devDependencies에 설치해줘.
npx prisma migrate dev --name init 실행하고 시드도 넣어줘.
```

---

## STEP 03 — 디렉토리 구조 재편 & 네비게이션

### 목표
다중 페이지를 위한 Route Group 구조와 공통 네비게이션 바를 만듭니다.

### 작업 내용
1. `app/(main)/` Route Group 생성
2. `app/(main)/layout.tsx` — Navbar + Footer 포함하는 공통 레이아웃
3. 기존 `page.tsx`를 `app/(main)/page.tsx`로 이동
4. `components/layout/navbar.tsx` — 게이밍 테마 네비게이션 바
5. `components/layout/mobile-nav.tsx` — 모바일 햄버거 메뉴
6. 기존 컴포넌트를 `components/home/` 폴더로 재배치
7. Footer를 공통 레이아웃으로 이동

### 완료 기준
- 네비게이션 바가 모든 페이지에 표시됨
- 홈/소개/프로젝트/블로그/방명록 메뉴 링크 존재
- 모바일에서 햄버거 메뉴 동작
- 기존 홈 페이지 UI가 그대로 유지됨

### 개발 프롬프트
```
다중 페이지를 위한 디렉토리 구조 재편과 네비게이션 바를 만들어줘.

1. Route Group 구조:
   - app/(main)/layout.tsx → Navbar + children + Footer 포함
   - app/(main)/page.tsx → 기존 홈 페이지 이동
   - app/layout.tsx → 루트 레이아웃은 html, body, 폰트, Analytics만 유지

2. 컴포넌트 재배치:
   - components/hero.tsx → components/home/hero.tsx
   - components/value-cards.tsx → components/home/value-cards.tsx
   - components/socials.tsx → components/home/socials.tsx
   - components/footer.tsx → components/layout/footer.tsx
   - import 경로 모두 수정

3. components/layout/navbar.tsx 신규 생성:
   - 게이밍 네온 테마 디자인 (기존 neon-purple/blue/cyan 활용)
   - 로고 또는 이름 "박태성" 표시
   - 메뉴: 홈(/), 소개(/about), 프로젝트(/projects), 블로그(/blog), 방명록(/guestbook)
   - 현재 페이지 하이라이트 (usePathname)
   - 스크롤 시 배경 블러 효과 (backdrop-blur)

4. components/layout/mobile-nav.tsx 신규 생성:
   - 햄버거 아이콘 (768px 이하에서 표시)
   - shadcn Sheet 컴포넌트로 사이드 메뉴
   - 메뉴 클릭 시 자동 닫힘

기존 홈 페이지의 디자인과 기능이 깨지지 않도록 주의해줘.
```

---

## STEP 04 — 하드코딩 데이터 → DB 연동

### 목표
홈 페이지의 하드코딩 데이터를 DB에서 불러오도록 변경합니다.

### 작업 내용
1. `hero.tsx` — Profile 데이터를 DB에서 조회
2. `value-cards.tsx` — ValueCard 데이터를 DB에서 조회
3. `socials.tsx` — SocialLink 데이터를 DB에서 조회
4. Server Component로 변환하여 직접 Prisma 호출
5. 데이터가 없을 때의 fallback 처리

### 완료 기준
- Prisma Studio에서 데이터 수정 → 페이지 새로고침 시 반영됨
- 기존과 동일한 UI 유지

### 개발 프롬프트
```
홈 페이지의 하드코딩 데이터를 DB에서 불러오도록 변경해줘.

1. app/(main)/page.tsx를 Server Component로 유지하면서:
   - Prisma로 Profile, ValueCard(order순), SocialLink(order순, isActive만) 조회
   - 조회한 데이터를 각 컴포넌트에 props로 전달

2. 각 컴포넌트 수정:
   - components/home/hero.tsx: Profile 타입 props 받기, "use client" 유지 가능
     - name, headline, subtitle, level, statusText, avatarUrl을 props에서 사용
   - components/home/value-cards.tsx: ValueCard[] 타입 props 받기
     - 기존 하드코딩 배열 제거, props에서 매핑
     - icon은 string으로 저장되므로 Lucide 아이콘 동적 매핑 함수 필요
   - components/home/socials.tsx: SocialLink[] 타입 props 받기
     - 여러 소셜 링크 표시 가능하도록 수정

3. types/index.ts에 타입 정의 (Prisma 타입 활용 또는 별도 정의)

4. 데이터가 없을 경우의 fallback UI 추가 (빈 상태 처리)

기존 디자인(네온 글로우, 그라디언트 등)이 정확히 유지되어야 해.
```

---

## STEP 05 — About(소개) 페이지

### 목표
상세 자기소개 페이지를 만듭니다.

### 작업 내용
1. `app/(main)/about/page.tsx` — 소개 페이지
2. 타임라인 컴포넌트 (성장 과정)
3. 스킬/관심사 카드
4. 상세 자기소개 (bio) 표시
5. SEO 메타데이터

### 완료 기준
- `/about` 경로로 접근 가능
- 네비게이션에서 이동 가능
- 게이밍 테마와 일관된 디자인

### 개발 프롬프트
```
About(소개) 페이지를 만들어줘.

app/(main)/about/page.tsx를 생성해서:

1. DB에서 Profile 데이터 조회 (Server Component)

2. 페이지 구성:
   - 상단: 프로필 카드 (이미지 + 이름 + 한줄 소개, Hero보다 작은 버전)
   - 중간: 타임라인 섹션 "성장 로그"
     - 게이밍 테마로 레벨업 타임라인 UI
     - 예시 데이터: "Lv.1 탄생", "Lv.7 초등학교 입학", "Lv.13 중학교 입학" 등
     - 세로 라인 + 네온 도트 + 카드 형태
   - 하단: 관심사/스킬 태그 클라우드
     - 게임, 카피바라, 수학, 영어 등을 네온 배지로 표시

3. 디자인:
   - 기존 네온 테마 유지 (neon-purple, neon-blue, neon-cyan)
   - 카드에 호버 글로우 이펙트
   - 섹션별 그라디언트 배경 글로우

4. SEO 메타데이터 추가 (title, description)

5. 스크롤 시 타임라인 요소가 순차적으로 나타나는 애니메이션 (CSS 또는 Intersection Observer)
```

---

## STEP 06 — NextAuth 인증 시스템

### 목표
관리자 전용 로그인 시스템을 구축합니다.

### 작업 내용
1. NextAuth.js v5 설치 및 설정
2. `lib/auth.ts` — NextAuth 설정 (Credentials Provider)
3. `app/api/auth/[...nextauth]/route.ts` — 인증 API
4. `app/(auth)/login/page.tsx` — 로그인 페이지
5. `middleware.ts` — `/admin/*` 경로 보호
6. `.env`에 인증 관련 환경변수 추가

### 완료 기준
- `/login`에서 관리자 로그인 가능
- 로그인 없이 `/admin` 접근 시 로그인 페이지로 리다이렉트
- 로그인 후 `/admin` 접근 가능

### 개발 프롬프트
```
NextAuth.js v5로 관리자 인증 시스템을 만들어줘.

1. next-auth@beta 설치 (pnpm)

2. lib/auth.ts:
   - Credentials Provider 사용
   - 환경변수(ADMIN_EMAIL, ADMIN_PASSWORD)로 관리자 계정 검증
   - 세션 전략: JWT

3. app/api/auth/[...nextauth]/route.ts:
   - NextAuth 핸들러 export

4. app/(auth)/login/page.tsx:
   - 게이밍 테마 로그인 페이지
   - 이메일 + 비밀번호 입력 폼 (shadcn Input, Button)
   - 네온 글로우 카드 안에 폼 배치
   - 에러 메시지 표시
   - 로그인 성공 시 /admin으로 리다이렉트

5. middleware.ts:
   - /admin으로 시작하는 경로 보호
   - 미인증 시 /login으로 리다이렉트

6. .env에 추가:
   - NEXTAUTH_SECRET="임의의-시크릿-키"
   - NEXTAUTH_URL="http://localhost:3000"
   - ADMIN_EMAIL="admin@taesung.dev"
   - ADMIN_PASSWORD="적절한-비밀번호"
```

---

## STEP 07 — 관리자 대시보드 레이아웃

### 목표
관리자 영역의 기본 레이아웃(사이드바 + 콘텐츠 영역)을 구축합니다.

### 작업 내용
1. `app/admin/layout.tsx` — 관리자 레이아웃 (사이드바 + 메인)
2. `app/admin/page.tsx` — 대시보드 메인 (통계 요약 카드)
3. `components/admin/admin-sidebar.tsx` — 관리자 사이드바
4. 로그아웃 버튼

### 완료 기준
- `/admin` 접근 시 사이드바 + 대시보드 표시
- 사이드바 메뉴: 대시보드, 프로필, 프로젝트, 블로그, 방명록
- 로그아웃 기능 동작

### 개발 프롬프트
```
관리자 대시보드 레이아웃을 만들어줘.

1. app/admin/layout.tsx:
   - 좌측 사이드바 + 우측 콘텐츠 영역
   - 모바일에서는 사이드바가 Sheet로 변환
   - 다크 테마 유지

2. components/admin/admin-sidebar.tsx:
   - 상단: 관리자 로고/이름
   - 메뉴 항목 (Lucide 아이콘 + 라벨):
     - 📊 대시보드 (/admin)
     - 👤 프로필 관리 (/admin/profile)
     - 📁 프로젝트 (/admin/projects)
     - 📝 블로그 (/admin/posts)
     - 💬 방명록 (/admin/guestbook)
   - 현재 경로 하이라이트
   - 하단: 로그아웃 버튼
   - shadcn Sidebar 컴포넌트 활용 가능

3. app/admin/page.tsx (대시보드 메인):
   - 통계 요약 카드 4개 (일단 하드코딩 숫자):
     - 총 프로젝트 수, 블로그 글 수, 방명록 수, 오늘 방문자 수
   - shadcn Card 컴포넌트 활용
   - 나중에 실제 데이터로 교체할 예정

게이밍 네온 테마를 관리자 영역에도 적용하되
좀 더 깔끔하고 기능적인 느낌으로 만들어줘.
```

---

## STEP 08 — 방명록 API & 페이지

### 목표
방문자가 메시지를 남길 수 있는 방명록 기능을 완성합니다.

### 작업 내용
1. Zod 유효성 스키마 (`lib/validations/guestbook.ts`)
2. API 라우트 — CRUD
3. 방명록 페이지 UI
4. 메시지 작성 폼
5. Rate Limiting (간단한 IP 기반)

### 완료 기준
- `/guestbook`에서 메시지 작성/조회 가능
- 관리자 로그인 시 삭제 가능
- 10초 내 중복 작성 방지

### 개발 프롬프트
```
방명록(게스트북) 기능을 만들어줘.

1. lib/validations/guestbook.ts:
   - Zod 스키마: nickname(2~20자), message(1~500자), emoji(optional)

2. API Routes:
   - app/api/guestbook/route.ts:
     - GET: 메시지 목록 (최신순, 페이지네이션 - page, limit 쿼리)
     - POST: 메시지 작성 (Zod 검증, 간단한 rate limit)
   - app/api/guestbook/[id]/route.ts:
     - DELETE: 관리자만 삭제 가능 (NextAuth 세션 확인)

3. 방명록 페이지 (app/(main)/guestbook/page.tsx):
   - 상단: 페이지 제목 "방명록" + 게이밍 서브 타이틀
   - 메시지 작성 폼:
     - 닉네임 입력 (shadcn Input)
     - 이모지 선택 (🎮🎯🎲🎪🎨 등 프리셋 버튼)
     - 메시지 입력 (shadcn Textarea)
     - 전송 버튼 (네온 그라디언트)
     - React Hook Form + Zod 연동
   - 메시지 목록:
     - 네온 카드 형태로 닉네임, 이모지, 메시지, 날짜 표시
     - 무한스크롤 또는 "더 보기" 버튼
     - 새 메시지 작성 시 목록 상단에 즉시 추가 (optimistic UI)

4. Rate Limiting:
   - 같은 IP에서 10초 내 중복 작성 방지
   - 에러 메시지: "잠시 후 다시 시도해주세요"

디자인은 기존 네온 테마와 일관되게, 카드마다 호버 글로우 이펙트 넣어줘.
```

---

## STEP 09 — 프로젝트 갤러리 API & 페이지

### 목표
프로젝트/작품을 카드 형태로 보여주는 갤러리를 만듭니다.

### 작업 내용
1. Zod 유효성 스키마 (`lib/validations/project.ts`)
2. 프로젝트 API 라우트
3. 프로젝트 목록 페이지
4. 프로젝트 상세 페이지
5. 태그 필터링

### 완료 기준
- `/projects`에서 프로젝트 카드 그리드 표시
- 태그 필터 동작
- 카드 클릭 시 상세 페이지 이동
- 관리자 API로 프로젝트 CRUD 가능

### 개발 프롬프트
```
프로젝트 갤러리 기능을 만들어줘.

1. lib/validations/project.ts:
   - Zod 스키마: title, description, content(optional), imageUrl(optional),
     tags(string), demoUrl(optional), sourceUrl(optional), isFeatured

2. API Routes:
   - app/api/projects/route.ts:
     - GET: 프로젝트 목록 (order순, 태그 필터 쿼리 지원)
     - POST: 프로젝트 생성 (관리자만)
   - app/api/projects/[id]/route.ts:
     - GET: 프로젝트 상세
     - PUT: 프로젝트 수정 (관리자만)
     - DELETE: 프로젝트 삭제 (관리자만)

3. 프로젝트 목록 (app/(main)/projects/page.tsx):
   - 상단: 페이지 제목 + 태그 필터 버튼 그룹
   - 카드 그리드 (sm:2열, md:3열):
     - 이미지 썸네일 (없으면 그라디언트 플레이스홀더)
     - 제목 + 설명 (2줄 말줄임)
     - 태그 배지 (네온 색상)
     - 호버 시 scale + 글로우 이펙트
     - 클릭 시 /projects/[id] 이동
   - Server Component로 데이터 페칭

4. 프로젝트 상세 (app/(main)/projects/[id]/page.tsx):
   - 큰 이미지 + 제목 + 전체 설명
   - 태그 목록
   - 데모 링크 / 소스코드 링크 버튼
   - 뒤로 가기 버튼

디자인은 기존 ValueCards의 네온 호버 이펙트 스타일을 참고해줘.
```

---

## STEP 10 — 관리자 콘텐츠 관리 UI

### 목표
관리자가 프로필, 프로젝트, 방명록을 웹에서 관리할 수 있게 합니다.

### 작업 내용
1. 프로필 편집 페이지 (`app/admin/profile/page.tsx`)
2. 프로젝트 관리 페이지 (목록 + 생성/수정 폼)
3. 방명록 관리 페이지 (목록 + 삭제)
4. Server Actions 또는 API 호출로 데이터 업데이트

### 완료 기준
- 관리자 로그인 후 프로필 수정 가능
- 프로젝트 생성/수정/삭제 가능
- 방명록 메시지 숨김/삭제 가능

### 개발 프롬프트
```
관리자 콘텐츠 관리 페이지들을 만들어줘.

1. app/admin/profile/page.tsx (프로필 관리):
   - DB에서 현재 Profile 로드
   - 편집 폼: 이름, 영어이름, 헤드라인, 서브타이틀, 레벨, 상태메시지, bio
   - React Hook Form + Zod
   - 저장 버튼 → Server Action 또는 API 호출
   - 성공 시 토스트 알림 (sonner)

2. app/admin/projects/page.tsx (프로젝트 관리):
   - 프로젝트 목록 테이블 (shadcn Table)
     - 제목, 태그, 생성일, Featured 여부
     - 수정/삭제 버튼
   - "새 프로젝트" 버튼 → Dialog 또는 별도 폼
   - 수정 시 기존 데이터 로드 → 폼 수정 → 저장
   - 삭제 시 확인 다이얼로그 (shadcn AlertDialog)

3. app/admin/guestbook/page.tsx (방명록 관리):
   - 방명록 메시지 목록 테이블
     - 닉네임, 메시지(잘라서), 작성일, 상태
   - 숨김/표시 토글 (isVisible)
   - 삭제 버튼 + 확인 다이얼로그

shadcn/ui의 Table, Dialog, AlertDialog, Input, Textarea, Button,
Toast(sonner) 컴포넌트를 적극 활용해줘.
```

---

## STEP 11 — 블로그 시스템 (MDX)

### 목표
MDX 기반 블로그 글 작성 및 렌더링 시스템을 구축합니다.

### 작업 내용
1. MDX 관련 패키지 설치 (`next-mdx-remote`)
2. MDX 커스텀 컴포넌트
3. 블로그 API (CRUD)
4. 블로그 목록/상세 페이지
5. 관리자 게시글 관리

### 완료 기준
- `/blog`에서 게시글 목록 표시
- `/blog/[slug]`에서 MDX 렌더링 (코드 하이라이팅 포함)
- 관리자에서 게시글 CRUD 가능

### 개발 프롬프트
```
MDX 기반 블로그 시스템을 만들어줘.

1. next-mdx-remote 설치 (pnpm)

2. lib/validations/post.ts:
   - Zod 스키마: title, slug, summary, content(MDX), tags, coverImage, isPublished

3. API Routes:
   - app/api/posts/route.ts: GET(목록, 공개된 것만), POST(관리자)
   - app/api/posts/[slug]/route.ts: GET(상세+조회수증가), PUT(관리자), DELETE(관리자)

4. 블로그 목록 (app/(main)/blog/page.tsx):
   - 게시글 카드 리스트 (세로 배치)
     - 커버 이미지 (없으면 그라디언트)
     - 제목 + 날짜 + 태그 + 요약
     - 호버 이펙트
   - 태그 필터

5. 블로그 상세 (app/(main)/blog/[slug]/page.tsx):
   - MDX 렌더링 (next-mdx-remote의 MDXRemote)
   - 커스텀 컴포넌트: 코드블록(게이밍 테마), 인용문, 이미지, 링크
   - 뒤로 가기 + 날짜 + 조회수 표시

6. 관리자 게시글 관리 (app/admin/posts/page.tsx):
   - 게시글 목록 테이블 (제목, slug, 공개여부, 조회수, 날짜)
   - 새 게시글 작성 페이지: Textarea에 MDX 직접 입력 + 미리보기
   - 수정/삭제 기능

코드블록 하이라이팅은 네온 테마에 맞는 다크 스타일로 해줘.
```

---

## STEP 12 — 이미지 업로드 시스템

### 목표
관리자가 이미지를 직접 업로드하고 관리할 수 있게 합니다.

### 작업 내용
1. 업로드 API (`app/api/upload/route.ts`)
2. `public/uploads/` 디렉토리 사용 (또는 Vercel Blob)
3. 업로드 UI 컴포넌트 (드래그 앤 드롭)
4. 프로젝트/블로그 폼에 이미지 업로드 연동

### 완료 기준
- 이미지를 드래그 앤 드롭으로 업로드 가능
- 업로드 후 URL 반환 → 폼에 자동 삽입
- 프로젝트/블로그 작성 시 이미지 첨부 가능

### 개발 프롬프트
```
이미지 업로드 시스템을 만들어줘.

1. app/api/upload/route.ts:
   - POST: multipart/form-data 이미지 수신
   - 파일 크기 제한 (5MB)
   - 확장자 검증 (jpg, png, gif, webp)
   - public/uploads/ 디렉토리에 저장 (유니크 파일명)
   - 저장된 이미지 URL 반환

2. components/admin/image-upload.tsx:
   - 드래그 앤 드롭 영역 (점선 테두리 + 아이콘)
   - 또는 "파일 선택" 버튼
   - 업로드 중 프로그레스/스피너
   - 업로드 완료 시 미리보기 이미지 표시
   - 업로드된 URL을 부모에 전달 (onChange)

3. 기존 관리자 폼에 연동:
   - 프로젝트 생성/수정 폼의 이미지 필드에 ImageUpload 컴포넌트 적용
   - 블로그 커버 이미지에도 적용
   - 프로필 아바타 변경에도 적용

4. .gitignore에 public/uploads/ 추가

로컬 개발용으로 public/uploads 사용하고,
나중에 Vercel Blob으로 교체 가능하도록 업로드 로직을 분리해줘.
```

---

## STEP 13 — 방문자 통계 & 대시보드

### 목표
페이지뷰를 기록하고 관리자 대시보드에 차트로 보여줍니다.

### 작업 내용
1. 페이지뷰 트래킹 API
2. 미들웨어 또는 클라이언트 트래킹
3. 관리자 대시보드에 recharts 차트
4. 통계 API

### 완료 기준
- 페이지 방문 시 자동으로 PageView 기록
- 관리자 대시보드에 일간/주간 방문 차트 표시
- 인기 페이지 순위 표시

### 개발 프롬프트
```
방문자 통계 기능을 만들어줘.

1. app/api/pageview/route.ts:
   - POST: path, userAgent, referer를 받아서 PageView 저장
   - 봇/크롤러는 필터링

2. 페이지뷰 트래킹:
   - components/analytics/page-tracker.tsx 클라이언트 컴포넌트
   - usePathname()으로 경로 변경 감지
   - 경로 변경 시 /api/pageview에 POST 요청
   - (main) 레이아웃에 포함

3. app/api/stats/route.ts (관리자만 접근):
   - 일간 페이지뷰 (최근 30일)
   - 인기 페이지 Top 10
   - 총 방명록 수, 총 프로젝트 수, 총 블로그 수

4. app/admin/page.tsx 업데이트 (대시보드):
   - 기존 하드코딩 숫자 → 실제 통계로 교체
   - recharts 라인 차트: 일간 방문자 추이
   - recharts 바 차트: 인기 페이지
   - 숫자 카드 4개: 오늘 방문, 이번 주 방문, 총 글 수, 총 방명록 수
   - 네온 테마에 맞는 차트 색상 (#a855f7, #3b82f6, #22d3ee)
```

---

## STEP 14 — SEO & 성능 최적화 & 배포 준비

### 목표
SEO를 강화하고, 성능을 최적화하고, 배포 준비를 마칩니다.

### 작업 내용
1. 각 페이지 메타데이터 (Open Graph, Twitter Cards)
2. `sitemap.xml` 자동 생성
3. `robots.txt`
4. RSS 피드 (`feed.xml`)
5. 이미지 최적화 (Next.js Image)
6. 로딩 UI (loading.tsx, Suspense)
7. 에러 UI (error.tsx, not-found.tsx)
8. 환경변수 정리

### 완료 기준
- 모든 페이지에 적절한 메타데이터 설정
- `/sitemap.xml`, `/robots.txt`, `/feed.xml` 접근 가능
- 모든 페이지에 로딩/에러 상태 처리
- Vercel 배포 가능 상태

### 개발 프롬프트
```
SEO, 성능 최적화, 배포 준비를 해줘.

1. 각 페이지 메타데이터:
   - app/(main)/layout.tsx: generateMetadata로 기본 OG 이미지, 사이트명 설정
   - 블로그 상세: 동적 메타데이터 (제목, 요약, 커버이미지)
   - 프로젝트 상세: 동적 메타데이터

2. SEO 파일:
   - app/sitemap.ts: 정적 페이지 + 동적 블로그/프로젝트 URL 자동 생성
   - app/robots.ts: 기본 robots.txt
   - app/feed.xml/route.ts: RSS 2.0 피드 (블로그 게시글)

3. 성능 최적화:
   - 외부 이미지 URL → Next.js Image 컴포넌트로 최적화
   - next.config.mjs에 remotePatterns 설정
   - 각 페이지 그룹에 loading.tsx (네온 스피너/스켈레톤)
   - error.tsx + not-found.tsx (게이밍 테마 에러 페이지)

4. 배포 준비:
   - .env.example 파일 정리 (필요한 환경변수 목록)
   - next.config.mjs에서 typescript ignoreBuildErrors 제거 (가능하면)
   - README.md 업데이트 (설치, 실행, 배포 방법)
   - Vercel 배포 시 필요한 설정 안내
```

---

## 🎯 사용 방법

1. **위 STEP을 순서대로** 하나씩 진행합니다
2. 각 STEP의 **"개발 프롬프트"** 블록을 복사해서 AI에게 전달합니다
3. 코드가 완성되면 **동작을 확인**합니다
4. 진행 현황 표에서 해당 STEP을 ✅로 변경합니다
5. 다음 STEP으로 넘어갑니다

> [!TIP]
> 각 STEP에서 문제가 발생하면, 해당 STEP의 에러 내용을 포함해서 다시 프롬프트를 보내면 됩니다.

> [!IMPORTANT]
> STEP 순서를 건너뛰지 마세요! 각 STEP은 이전 STEP의 결과물에 의존합니다.
