# CHAERIN YEO Portfolio

GitHub Pages에서 바로 배포할 수 있는 정적 포트폴리오입니다.

## 콘텐츠 변경

모든 텍스트와 프로젝트 정보는 [`js/data.js`](./js/data.js)에서 수정합니다.

- 상단: 소개 · 경력 · 프로젝트 본문(기능 설명, 트러블 슈팅)
- 하단 블록: 메인 화면 지표(`stats`), 강점(`strengths`), 프로젝트 순서(`projectOrder`), 프로젝트별 `tagline` · `highlights` · `cover` · `gallery` · `architecture` · `erd`
- 프로젝트 화면 · 아키텍처 이미지는 각 프로젝트 GitHub README에서 가져와 `assets/media/`에 둡니다. 갤러리 항목에 `phone: true`를 주면 세로 화면 줄에 배치됩니다.

## 구조

| 파일 | 역할 |
| --- | --- |
| `index.html` · `js/main.js` | 메인 (Hero · About · Experience · Projects · Contact) |
| `project-detail.html` · `js/project-detail.js` | 프로젝트 케이스 스터디 (목차 · 화면 · 아키텍처 · 기능 · 트러블 슈팅 · 라이트박스) |
| `css/site.css` | 공통 디자인 토큰과 메인 스타일 |
| `css/detail.css` | 케이스 스터디 전용 스타일 |

## GitHub Pages 배포

1. GitHub 저장소에 push합니다.
2. **Settings → Pages**에서 `Deploy from a branch`를 선택합니다.
3. `main` 브랜치의 `/ (root)` 폴더를 선택해 저장합니다.
4. 발급된 주소에서 확인합니다.

폼은 서버 없이 동작하도록 사용자의 메일 앱을 여는 `mailto:` 방식입니다. 실서비스 수신 폼이 필요하다면 Formspree, EmailJS 또는 자체 API를 연결하세요.
