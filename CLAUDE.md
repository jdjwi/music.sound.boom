# music.sound.boom

## Project Overview
소리에 반응하는 3D 구형 물체가 화면 중앙에 위치한 인터랙티브 웹사이트.
음악/보이스/모든 소리의 감정에 따라 색상, 크기, 형태가 변화하는 구체.

## Tech Stack
- React 18 + TypeScript
- Vite (vite-plugin-glsl for GLSL imports)
- Three.js via @react-three/fiber + @react-three/drei
- Web Audio API (native, no library)
- Custom GLSL shaders (NOT drei MeshDistortMaterial)

## Architecture
```
audio/     → Web Audio API, FFT, mic input (AudioData)
emotion/   → AudioData → VisualParams mapping (pure functions)
scene/     → Three.js rendering, custom shaders, sphere geometry
ui/        → Minimal HTML overlay (mic button, controls)
utils/     → Math helpers, constants, type declarations
```

## Key Decisions
- IcosahedronGeometry (균일한 정점 분포) over SphereGeometry
- Custom GLSL shaders to avoid generic AI aesthetic
- useRef for audio data (not useState) to prevent per-frame re-renders
- No state management library (React Context + useRef sufficient)
- Black background default (#000000)

## Development Phases
- Phase 0: Static sphere on black background (CURRENT)
- Phase 1: Audio input (AudioEngine, mic connection)
- Phase 2: Custom GLSL shaders (morphing sphere)
- Phase 3: Audio → Visual connection (EmotionMapper)
- Phase 4: Polish (dark/light toggle, bloom, idle animation)
- Phase 5: Deploy

## gstack Skills Reference (https://github.com/garrytan/gstack.git)
활용 시점에 맞춰 참조할 스킬:

### Planning
- `/office-hours` — 제품 방향성 검증 (6가지 핵심 질문)
- `/plan-eng-review` — 아키텍처 리뷰, ASCII 다이어그램
- `/plan-design-review` — 디자인 사전 심사 (7개 패스)

### Design
- `/design-consultation` — 디자인 시스템 구축 (색상, 타이포, 모션)
- `/design-review` — 라이브 사이트 80항목 비주얼 감사

### Quality
- `/review` — 스태프 엔지니어 코드 리뷰 (N+1, race condition 등)
- `/qa` — QA 테스트 + 자동 수정
- `/benchmark` — 성능 프로파일링 (WebGL Core Web Vitals)

### Security & Safety
- `/cso` — 보안 감사 (마이크 권한, OWASP)
- `/careful` — 위험 명령 경고
- `/freeze` — 편집 범위 제한

### Release
- `/ship` — 릴리스 워크플로우 (VERSION, CHANGELOG)
- `/document-release` — 자동 문서 업데이트

### Learning
- `/retro` — 주간 회고 분석
- `/learn` — 세션 간 학습 관리

## Commands
```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```
