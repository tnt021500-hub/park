# 🎮 박태성 포트폴리오 사이트 — 백엔드 고도화 개발 기획서

> **문서 작성일**: 2026-03-08  
> **프로젝트**: 박태성 개인 프로필/포트폴리오 사이트  
> **현재 스택**: Next.js 16 · TypeScript · Tailwind CSS 4 · shadcn/ui · Vercel Analytics

---

## 📋 목차

1. [현재 상태 분석](#1-현재-상태-분석)
2. [백엔드 고도화 목표](#2-백엔드-고도화-목표)
3. [기술 스택 선정](#3-기술-스택-선정)
4. [아키텍처 설계](#4-아키텍처-설계)
5. [기능별 상세 개발 계획](#5-기능별-상세-개발-계획)
6. [디렉토리 구조 설계](#6-디렉토리-구조-설계)
7. [데이터베이스 스키마 설계](#7-데이터베이스-스키마-설계)
8. [API 설계](#8-api-설계)
9. [개발 우선순위 및 단계별 로드맵](#9-개발-우선순위-및-단계별-로드맵)
10. [배포 및 운영 전략](#10-배포-및-운영-전략)

---

## 1. 현재 상태 분석

### 1.1 프로젝트 개요
**"행복을 설계하는 게이머, 박태성"**의 개인 소개 웹사이트로, 게이밍/네온 테마의 다크 UI를 사용합니다.

### 1.2 현재 구조

```
📁 프로젝트 루트
├── app/
│   ├── globals.css         ← 게이밍 네온 테마 (purple/blue/cyan)
│   ├── layout.tsx          ← 루트 레이아웃 (한국어, Geist 폰트)
│   └── page.tsx            ← 메인 페이지 (Hero → Socials → ValueCards → Footer)
├── components/
│   ├── hero.tsx            ← 프로필 이미지 + 소개 헤드라인
│   ├── socials.tsx         ← 인스타그램 팔로우 버튼
│   ├── value-cards.tsx     ← 가치관/취미 카드 4장
│   ├── footer.tsx          ← 하단 푸터
│   └── ui/                 ← shadcn/ui 컴포넌트 57개
├── hooks/                  ← use-mobile, use-toast
├── lib/                    ← utils (cn 함수)
├── styles/                 ← 기본 shadcn 테마 (미사용 가능성)
└── public/                 ← 파비콘, 플레이스홀더 이미지
```

### 1.3 현재 한계점

| 영역 | 현재 상태 | 문제점 |
|------|-----------|--------|
| 데이터 관리 | 모든 콘텐츠가 하드코딩 | 수정 시 코드 직접 편집 필요 |
| 페이지 구성 | 단일 페이지(Single Page) | 확장 불가, SEO 제한 |
| 사용자 인터랙션 | 외부 링크(인스타) 1개 뿐 | 방문자 소통 수단 없음 |
| 관리 기능 | 없음 | 콘텐츠 업데이트가 불편 |
| API 연동 | 없음 | 동적 데이터 활용 불가 |
| 이미지 관리 | 외부 URL 직접 참조 | 관리 불편, 링크 만료 위험 |

---

## 2. 백엔드 고도화 목표

### 2.1 핵심 목표
```
🎯 정적 소개 페이지 → 동적 개인 포트폴리오 플랫폼으로 진화
```

### 2.2 기능 목표 요약

| 우선순위 | 기능 | 설명 |
|:--------:|------|------|
| 🔴 P0 | **다중 페이지 구조** | About, Projects, Blog, Guestbook 등 |
| 🔴 P0 | **CMS(콘텐츠 관리)** | 관리자가 콘텐츠를 쉽게 수정 |
| 🟡 P1 | **방명록/게스트북** | 방문자 메시지 (게이밍 테마) |
| 🟡 P1 | **프로젝트 갤러리** | 작품/프로젝트 쇼케이스 |
| 🟢 P2 | **블로그 시스템** | MDX 기반 게시글 작성 |
| 🟢 P2 | **방문자 통계 대시보드** | 방문 현황 시각화 |
| 🔵 P3 | **인증 시스템** | 관리자 로그인 |
| 🔵 P3 | **이미지 업로드** | 로컬 이미지 관리 |

---

## 3. 기술 스택 선정

### 3.1 백엔드/인프라 스택

```
┌─────────────────────────────────────────────────────┐
│                  기술 스택 구성도                      │
├─────────────────────────────────────────────────────┤
│  프레임워크     Next.js 16 (App Router + API Routes) │
│  언어          TypeScript                           │
│  ORM           Prisma                               │
│  데이터베이스    SQLite (개발) → PostgreSQL (운영)     │
│  인증           NextAuth.js v5                       │
│  파일 저장      Vercel Blob (or local /public)       │
│  콘텐츠         MDX (블로그) + DB (동적 데이터)        │
│  유효성 검증     Zod (이미 설치됨)                     │
│  폼 처리        React Hook Form (이미 설치됨)         │
│  배포           Vercel                               │
└─────────────────────────────────────────────────────┘
```

### 3.2 선택 근거

| 기술 | 선택 이유 |
|------|-----------|
| **Next.js API Routes** | 별도 백엔드 서버 불필요, 프론트와 통합 관리 |
| **Prisma** | TypeScript 친화적, 직관적 스키마, Auto Migration |
| **SQLite → PostgreSQL** | 개발 시 간편(파일 DB), 배포 시 확장성 확보 |
| **NextAuth.js v5** | Next.js App Router 네이티브 지원, 간단한 설정 |
| **Zod** | 이미 설치되어 있으므로, API 입력 검증에 그대로 활용 |

---

## 4. 아키텍처 설계

### 4.1 전체 아키텍처

```
┌──────────────────────────────────────────────────────────────────┐
│                         클라이언트 (브라우저)                       │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐    │
│   │  메인     │ │  프로젝트 │ │  블로그   │ │  방명록/게스트북  │    │
│   │  (Hero)  │ │  갤러리   │ │  (MDX)   │ │  (실시간 피드)   │    │
│   └────┬─────┘ └────┬─────┘ └────┬─────┘ └───────┬──────────┘   │
│        │            │            │                │              │
├────────┼────────────┼────────────┼────────────────┼──────────────┤
│   ┌────▼────────────▼────────────▼────────────────▼──────────┐   │
│   │              Next.js App Router                          │   │
│   │    ┌─────────────────────────────────────────────────┐   │   │
│   │    │           Server Components (RSC)               │   │   │
│   │    │    · 서버 사이드 데이터 페칭                       │   │   │
│   │    │    · SEO 최적화 메타데이터 생성                    │   │   │
│   │    └─────────────────────────────────────────────────┘   │   │
│   │    ┌─────────────────────────────────────────────────┐   │   │
│   │    │           API Routes (/api/*)                   │   │   │
│   │    │    · 방명록 CRUD                                 │   │   │
│   │    │    · 프로젝트 관리                                │   │   │
│   │    │    · 이미지 업로드                                │   │   │
│   │    │    · 관리자 인증                                  │   │   │
│   │    └──────────────────┬──────────────────────────────┘   │   │
│   │                      │                                   │   │
│   │    ┌─────────────────▼──────────────────────────────┐   │   │
│   │    │              Prisma ORM                        │   │   │
│   │    └──────────────────┬──────────────────────────────┘   │   │
│   │                      │                                   │   │
│   │    ┌─────────────────▼──────────────────────────────┐   │   │
│   │    │     SQLite (Dev) / PostgreSQL (Prod)           │   │   │
│   │    └────────────────────────────────────────────────┘   │   │
│   └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
```

### 4.2 데이터 흐름

```
사용자 요청 → Next.js Route Handler → Zod 검증 → Prisma → DB
                   ↓ (인증 필요 시)
              NextAuth.js 미들웨어 체크
```

---

## 5. 기능별 상세 개발 계획

### 5.1 🔴 P0 — 다중 페이지 구조

기존 단일 페이지를 여러 페이지로 분리하여 확장성을 확보합니다.

**페이지 구성:**

| 경로 | 페이지 | 설명 |
|------|--------|------|
| `/` | 홈 | 기존 Hero + ValueCards 유지, 네비게이션 추가 |
| `/about` | 소개 | 상세 자기소개, 타임라인, 스킬 등 |
| `/projects` | 프로젝트 | 작품/프로젝트 카드 갤러리 |
| `/blog` | 블로그 | 게시글 목록 |
| `/blog/[slug]` | 게시글 상세 | MDX 렌더링 |
| `/guestbook` | 방명록 | 방문자 메시지 피드 |
| `/admin` | 관리자 | 콘텐츠 관리 대시보드 (인증 필요) |

**개발 항목:**
- [ ] 공통 네비게이션 바 컴포넌트 (`components/navbar.tsx`)
- [ ] 게이밍 테마 네비게이션 (네온 글로우, 호버 이펙트)
- [ ] 모바일 반응형 햄버거 메뉴
- [ ] 페이지 전환 애니메이션
- [ ] 각 페이지별 메타데이터 (SEO)

---

### 5.2 🔴 P0 — CMS (콘텐츠 관리 시스템)

하드코딩된 데이터를 DB로 이관하여 관리자 페이지에서 수정 가능하게 만듭니다.

**관리 대상 콘텐츠:**
- 프로필 정보 (이름, 소개, 레벨, 상태 등)
- 가치관 카드 (아이콘, 제목, 설명, 색상)
- 소셜 링크 (Instagram 등)
- 프로젝트 목록
- 블로그 게시글

**개발 항목:**
- [ ] Prisma 스키마 정의 (Profile, ValueCard, SocialLink, Project, Post 모델)
- [ ] 시드 데이터 마이그레이션 (현재 하드코딩 데이터 → DB)
- [ ] 관리자 CRUD UI (shadcn/ui 활용)
- [ ] Server Actions를 활용한 데이터 업데이트

---

### 5.3 🟡 P1 — 방명록(게스트북) 시스템

방문자가 메시지를 남길 수 있는 게이밍 테마 방명록입니다.

**핵심 기능:**
- 닉네임 + 메시지 작성 (비로그인)
- 실시간 피드 (최신순 정렬)
- 관리자 삭제 기능
- 스팸 방지 (Rate Limiting)
- 네온 카드 UI + 작성 시 글로우 애니메이션

**개발 항목:**
- [ ] `GuestbookEntry` Prisma 모델
- [ ] `POST /api/guestbook` — 메시지 작성 API
- [ ] `GET /api/guestbook` — 메시지 목록 조회 API (페이지네이션)
- [ ] `DELETE /api/guestbook/[id]` — 관리자 삭제 API
- [ ] 방명록 페이지 UI (`app/guestbook/page.tsx`)
- [ ] 메시지 작성 폼 컴포넌트 (React Hook Form + Zod)
- [ ] Rate Limiter 미들웨어

---

### 5.4 🟡 P1 — 프로젝트 갤러리

작품/프로젝트를 카드 형태로 쇼케이스합니다.

**핵심 기능:**
- 프로젝트 카드 그리드 (이미지 + 제목 + 설명 + 태그)
- 상세 페이지 (스크린샷, 기술 스택, 링크)
- 필터링 (태그/카테고리)
- 관리자 CRUD

**개발 항목:**
- [ ] `Project` Prisma 모델 (title, description, image, tags, links, etc.)
- [ ] `GET /api/projects` — 프로젝트 목록 API
- [ ] `POST /api/projects` — 프로젝트 생성 API (관리자)
- [ ] 프로젝트 목록 페이지 (`app/projects/page.tsx`)
- [ ] 프로젝트 상세 페이지 (`app/projects/[id]/page.tsx`)
- [ ] 프로젝트 카드 컴포넌트 (네온 호버 이펙트)

---

### 5.5 🟢 P2 — 블로그 시스템

MDX 기반으로 풍부한 블로그 게시글을 작성합니다.

**핵심 기능:**
- MDX 렌더링 (코드 하이라이팅, 이미지, 커스텀 컴포넌트)
- 게시글 목록 (날짜, 태그, 요약)
- 카테고리/태그 필터
- 조회수 카운팅
- SEO 최적화 (Open Graph, 구조화 데이터)

**개발 항목:**
- [ ] MDX 설정 (next-mdx-remote 또는 contentlayer)
- [ ] `Post` Prisma 모델 (제목, 슬러그, 내용, 태그, 공개여부, 조회수)
- [ ] 블로그 목록 페이지 (`app/blog/page.tsx`)
- [ ] 블로그 상세 페이지 (`app/blog/[slug]/page.tsx`)
- [ ] MDX 커스텀 컴포넌트 (게이밍 테마에 맞는 코드블록, 인용문 등)
- [ ] RSS 피드 생성 (`app/feed.xml/route.ts`)

---

### 5.6 🟢 P2 — 방문자 통계 대시보드

관리자가 방문 현황을 확인할 수 있는 대시보드 (recharts 활용)

**핵심 기능:**
- 일간/주간/월간 페이지뷰
- 인기 게시글 순위
- 방명록 메시지 수 추이
- 브라우저/디바이스 분포

**개발 항목:**
- [ ] `PageView` Prisma 모델
- [ ] 페이지뷰 트래킹 미들웨어
- [ ] 관리자 대시보드 UI (`app/admin/page.tsx`)
- [ ] recharts 기반 차트 컴포넌트 (이미 recharts 설치됨)

---

### 5.7 🔵 P3 — 인증 시스템

관리자 전용 인증으로, 콘텐츠 관리 기능을 보호합니다.

**방식:** NextAuth.js v5 + Credentials Provider (단일 관리자 계정)

**개발 항목:**
- [ ] NextAuth.js v5 설정 (`lib/auth.ts`)
- [ ] 관리자 로그인 페이지 (`app/login/page.tsx`)
- [ ] 인증 미들웨어 (`middleware.ts`) — `/admin/*` 경로 보호
- [ ] 세션 관리 및 로그아웃
- [ ] 환경변수로 관리자 계정 설정 (`.env`)

---

### 5.8 🔵 P3 — 이미지 업로드 시스템

외부 URL 의존을 줄이고, 자체 이미지 관리를 구축합니다.

**개발 항목:**
- [ ] `POST /api/upload` — 이미지 업로드 API
- [ ] Vercel Blob 또는 로컬 `/public/uploads` 저장
- [ ] 이미지 최적화 (Next.js Image 컴포넌트 활용)
- [ ] 업로드 UI 컴포넌트 (드래그 앤 드롭)

---

## 6. 디렉토리 구조 설계

고도화 후 목표 디렉토리 구조:

```
📁 프로젝트 루트
├── app/
│   ├── (main)/                    ← 메인 레이아웃 그룹
│   │   ├── layout.tsx             ← 공통 레이아웃 (Navbar + Footer)
│   │   ├── page.tsx               ← 홈
│   │   ├── about/
│   │   │   └── page.tsx           ← 소개 페이지
│   │   ├── projects/
│   │   │   ├── page.tsx           ← 프로젝트 목록
│   │   │   └── [id]/
│   │   │       └── page.tsx       ← 프로젝트 상세
│   │   ├── blog/
│   │   │   ├── page.tsx           ← 블로그 목록
│   │   │   └── [slug]/
│   │   │       └── page.tsx       ← 게시글 상세
│   │   └── guestbook/
│   │       └── page.tsx           ← 방명록
│   │
│   ├── (auth)/                    ← 인증 레이아웃 그룹
│   │   └── login/
│   │       └── page.tsx           ← 로그인 페이지
│   │
│   ├── admin/                     ← 관리자 영역
│   │   ├── layout.tsx             ← 관리자 레이아웃 (사이드바)
│   │   ├── page.tsx               ← 대시보드
│   │   ├── posts/
│   │   │   └── page.tsx           ← 게시글 관리
│   │   ├── projects/
│   │   │   └── page.tsx           ← 프로젝트 관리
│   │   └── guestbook/
│   │       └── page.tsx           ← 방명록 관리
│   │
│   ├── api/                       ← API Routes
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts       ← NextAuth 핸들러
│   │   ├── guestbook/
│   │   │   ├── route.ts           ← GET(목록), POST(작성)
│   │   │   └── [id]/
│   │   │       └── route.ts       ← DELETE(삭제)
│   │   ├── projects/
│   │   │   ├── route.ts           ← GET, POST
│   │   │   └── [id]/
│   │   │       └── route.ts       ← PUT, DELETE
│   │   ├── posts/
│   │   │   ├── route.ts           ← GET, POST
│   │   │   └── [slug]/
│   │   │       └── route.ts       ← GET, PUT, DELETE
│   │   └── upload/
│   │       └── route.ts           ← 이미지 업로드
│   │
│   ├── globals.css
│   └── layout.tsx                 ← 루트 레이아웃
│
├── components/
│   ├── layout/                    ← 레이아웃 컴포넌트
│   │   ├── navbar.tsx
│   │   ├── mobile-nav.tsx
│   │   └── footer.tsx
│   ├── home/                      ← 홈 페이지 컴포넌트
│   │   ├── hero.tsx
│   │   ├── socials.tsx
│   │   └── value-cards.tsx
│   ├── blog/                      ← 블로그 컴포넌트
│   │   ├── post-card.tsx
│   │   ├── post-list.tsx
│   │   └── mdx-components.tsx
│   ├── projects/                  ← 프로젝트 컴포넌트
│   │   ├── project-card.tsx
│   │   └── project-grid.tsx
│   ├── guestbook/                 ← 방명록 컴포넌트
│   │   ├── entry-card.tsx
│   │   ├── entry-form.tsx
│   │   └── entry-list.tsx
│   ├── admin/                     ← 관리자 컴포넌트
│   │   ├── admin-sidebar.tsx
│   │   ├── stats-cards.tsx
│   │   └── data-table.tsx
│   └── ui/                        ← shadcn/ui (기존 유지)
│
├── lib/
│   ├── utils.ts                   ← 기존 유틸
│   ├── auth.ts                    ← NextAuth 설정
│   ├── prisma.ts                  ← Prisma 클라이언트 싱글톤
│   └── validations/               ← Zod 스키마
│       ├── guestbook.ts
│       ├── project.ts
│       └── post.ts
│
├── prisma/
│   ├── schema.prisma              ← 데이터베이스 스키마
│   ├── seed.ts                    ← 시드 데이터
│   └── migrations/                ← 마이그레이션 히스토리
│
├── content/                       ← MDX 블로그 게시글
│   └── posts/
│       └── first-post.mdx
│
├── hooks/                         ← 커스텀 훅 (기존 + 추가)
├── types/                         ← TypeScript 타입 정의
│   └── index.ts
│
├── middleware.ts                   ← NextAuth 미들웨어
├── .env                           ← 환경변수
├── .env.example                   ← 환경변수 예시
└── ... (기존 설정 파일들)
```

---

## 7. 데이터베이스 스키마 설계

### 7.1 Prisma 스키마 (초안)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"    // 개발환경: sqlite → 운영: postgresql
  url      = env("DATABASE_URL")
}

// ─── 프로필 정보 ───
model Profile {
  id          String   @id @default(cuid())
  name        String                         // "박태성"
  nameEn      String?                        // "Park Tae-sung"
  headline    String                         // "행복을 설계하는 게이머"
  subtitle    String                         // "13년생 중학생"
  statusText  String   @default("접속 중")    // 상태 메시지
  level       Int      @default(13)          // 레벨
  avatarUrl   String?                        // 프로필 이미지
  bio         String?                        // 상세 소개 (About 페이지)
  updatedAt   DateTime @updatedAt
}

// ─── 가치관/취미 카드 ───
model ValueCard {
  id          String   @id @default(cuid())
  icon        String                         // Lucide 아이콘 이름
  title       String                         // 카드 제목
  description String                         // 카드 설명
  color       String   @default("neon-purple") // 카드 색상 테마
  order       Int      @default(0)           // 정렬 순서
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// ─── 소셜 링크 ───
model SocialLink {
  id        String   @id @default(cuid())
  platform  String                           // "instagram", "youtube" 등
  url       String                           // 링크 URL
  label     String                           // 표시 텍스트
  icon      String?                          // 아이콘 이름
  order     Int      @default(0)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
}

// ─── 프로젝트 ───
model Project {
  id          String   @id @default(cuid())
  title       String
  description String
  content     String?                        // 상세 내용 (마크다운)
  imageUrl    String?                        // 대표 이미지
  tags        String                         // 쉼표 구분 태그 문자열
  demoUrl     String?                        // 데모 링크
  sourceUrl   String?                        // 소스코드 링크
  isFeatured  Boolean  @default(false)       // 메인 페이지에 노출
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// ─── 블로그 게시글 ───
model Post {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique              // URL 슬러그
  summary     String?                       // 요약
  content     String                        // MDX 내용
  tags        String?                       // 쉼표 구분 태그
  coverImage  String?                       // 커버 이미지
  isPublished Boolean  @default(false)      // 공개 여부
  viewCount   Int      @default(0)          // 조회수
  publishedAt DateTime?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// ─── 방명록 ───
model GuestbookEntry {
  id        String   @id @default(cuid())
  nickname  String                          // 닉네임
  message   String                          // 메시지 내용
  emoji     String?  @default("🎮")         // 대표 이모지
  ipHash    String?                         // IP 해시 (스팸 방지)
  isVisible Boolean  @default(true)         // 노출 여부 (관리자 숨김)
  createdAt DateTime @default(now())
}

// ─── 페이지뷰 (통계) ───
model PageView {
  id        String   @id @default(cuid())
  path      String                          // 페이지 경로
  userAgent String?                         // 브라우저 정보
  referer   String?                         // 유입 경로
  createdAt DateTime @default(now())
}
```

---

## 8. API 설계

### 8.1 REST API 명세

#### 🎮 방명록 API

| Method | Endpoint | 인증 | 설명 |
|--------|----------|:----:|------|
| `GET` | `/api/guestbook` | ❌ | 메시지 목록 (페이지네이션) |
| `POST` | `/api/guestbook` | ❌ | 메시지 작성 (Rate Limit 적용) |
| `DELETE` | `/api/guestbook/[id]` | ✅ | 메시지 삭제 (관리자) |

```typescript
// POST /api/guestbook 요청 바디
{
  nickname: string    // 2~20자
  message: string     // 1~500자
  emoji?: string      // 이모지 (기본: 🎮)
}

// GET /api/guestbook 응답
{
  entries: GuestbookEntry[]
  pagination: { page: number, totalPages: number, total: number }
}
```

#### 📁 프로젝트 API

| Method | Endpoint | 인증 | 설명 |
|--------|----------|:----:|------|
| `GET` | `/api/projects` | ❌ | 프로젝트 목록 |
| `GET` | `/api/projects/[id]` | ❌ | 프로젝트 상세 |
| `POST` | `/api/projects` | ✅ | 프로젝트 생성 |
| `PUT` | `/api/projects/[id]` | ✅ | 프로젝트 수정 |
| `DELETE` | `/api/projects/[id]` | ✅ | 프로젝트 삭제 |

#### 📝 블로그 API

| Method | Endpoint | 인증 | 설명 |
|--------|----------|:----:|------|
| `GET` | `/api/posts` | ❌ | 게시글 목록 |
| `GET` | `/api/posts/[slug]` | ❌ | 게시글 상세 |
| `POST` | `/api/posts` | ✅ | 게시글 생성 |
| `PUT` | `/api/posts/[slug]` | ✅ | 게시글 수정 |
| `DELETE` | `/api/posts/[slug]` | ✅ | 게시글 삭제 |

#### 📊 통계 & 기타

| Method | Endpoint | 인증 | 설명 |
|--------|----------|:----:|------|
| `POST` | `/api/pageview` | ❌ | 페이지뷰 기록 |
| `GET` | `/api/stats` | ✅ | 통계 데이터 조회 |
| `POST` | `/api/upload` | ✅ | 이미지 업로드 |

---

## 9. 개발 우선순위 및 단계별 로드맵

### Phase 1 — 기반 구축 (1~2주)

> 📌 목표: 백엔드 인프라, 다중 페이지, 기본 인증

```
Week 1:
  ✦ Prisma 설정 + DB 스키마 생성 + 시드 데이터
  ✦ NextAuth.js 인증 설정 (관리자 로그인)
  ✦ 미들웨어 (인증 보호)
  ✦ 디렉토리 구조 재편 (Route Groups)
  ✦ 공통 Navbar + Footer 분리

Week 2:
  ✦ 하드코딩 데이터 → DB 연동 (프로필, ValueCards, Socials)
  ✦ About 페이지 (타임라인, 상세 소개)
  ✦ 관리자 대시보드 기본 레이아웃
```

### Phase 2 — 핵심 기능 (2~3주)

> 📌 목표: 방명록, 프로젝트 갤러리

```
Week 3:
  ✦ 방명록 API (CRUD) + Rate Limiting
  ✦ 방명록 페이지 UI (게이밍 테마 카드, 작성 폼)

Week 4:
  ✦ 프로젝트 갤러리 API + UI
  ✦ 프로젝트 상세 페이지
  ✦ 관리자 프로젝트/방명록 관리 UI

Week 5:
  ✦ 이미지 업로드 시스템
  ✦ 관리자 콘텐츠 편집 (프로필, 카드)
```

### Phase 3 — 확장 기능 (2~3주)

> 📌 목표: 블로그, 통계

```
Week 6:
  ✦ MDX 블로그 설정 + 커스텀 컴포넌트
  ✦ 블로그 목록/상세 페이지

Week 7:
  ✦ 페이지뷰 트래킹
  ✦ 관리자 통계 대시보드 (recharts)
  ✦ SEO 고도화 (sitemap, RSS, Open Graph)

Week 8:
  ✦ 최종 테스트 + 버그 수정
  ✦ 성능 최적화 + 배포
```

---

## 10. 배포 및 운영 전략

### 10.1 환경 구성

```bash
# .env.example
DATABASE_URL="file:./dev.db"              # 개발: SQLite
# DATABASE_URL="postgresql://..."         # 운영: PostgreSQL (Vercel Postgres 등)

NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="hashed-password"

BLOB_READ_WRITE_TOKEN="vercel-blob-token" # 이미지 업로드용
```

### 10.2 배포 플랫폼

| 서비스 | 용도 | 비용 |
|--------|------|------|
| **Vercel** | Next.js 호스팅 + 서버리스 | 무료 (Hobby) |
| **Vercel Postgres** | 운영 DB | 무료 (256MB) |
| **Vercel Blob** | 이미지 저장 | 무료 (250MB) |

### 10.3 운영 체크리스트

- [ ] 환경변수 설정 (Vercel Dashboard)
- [ ] 데이터베이스 마이그레이션 실행
- [ ] 시드 데이터 투입
- [ ] HTTPS + 커스텀 도메인 연결
- [ ] 에러 모니터링 (Vercel 내장 or Sentry)
- [ ] 정기 DB 백업 설정

---

## 📝 참고사항

### 기존 코드와의 호환성
- 기존 컴포넌트(`hero.tsx`, `value-cards.tsx` 등)는 **그대로 유지**하되 데이터 소스만 DB로 변경
- shadcn/ui 컴포넌트 57개를 그대로 활용하여 관리자 UI 구축
- 게이밍 네온 테마(neon-purple, neon-blue, neon-cyan)를 새 페이지에도 일관되게 적용
- 이미 설치된 `zod`, `react-hook-form`, `recharts`를 적극 활용

### 확장 가능성
- 향후 **게임 포트폴리오 전용 기능** (게임 리뷰, 플레이 기록)
- **다국어 지원** (한국어/영어 — 이미 name/nameEn 구조)
- **실시간 기능** (방명록 실시간 알림 등)

---

> 🎮 *"레벨 13의 모험은 이제 시작이다!"*
