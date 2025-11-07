# psw-fe-ra-2024-group-8

An Angular 16 front‑end application that implements a gamified tourist experience platform. A tourist (player) explores tours composed of checkpoints, uncovers “secrets” (hidden interactive objects), triggers encounters, accumulates XP, levels up, and (once sufficiently experienced, e.g. level ≥ 10) creates and reviews challenges for other tourists.  
This repository is a mirror of the original collaborative project and highlights the evolution of interactive, map‑driven tour mechanics and progressive player capabilities.

> This README emphasizes overall project goals and specifically the individual contributions of [@milosmat](https://github.com/milosmat), based on the full commit and PR history (43 commits retrieved).

---

## Table of Contents
1. Overview  
2. Core Concepts & Domain Model  
3. Feature Highlights  
4. Technology Stack  
5. Project Architecture (High-Level)  
6. Development & Scripts  
7. Map & Spatial Interactions  
8. Gamification & Progression  
9. Encounters & Challenges  
10. Internationalization & Content  
11. Security / Quality Practices  
12. Contributions by @milosmat (Full Coverage)  
13. Roadmap / Potential Next Steps  
14. How to Contribute  
15. License  
16. Final Notes  

---

## 1. Overview

The application enables:
- Creation, launch (“pokretanje”), and progression of tours via ordered checkpoints.
- Discovery of secrets tied to checkpoints or map objects (XP rewards / progression triggers).
- Dynamic encounters (location / state / timing based).
- XP accumulation, level progression, and gated feature unlocks (challenge authoring at level 10).
- Challenge authoring & peer review workflow.
- Integrated map layer (Leaflet + routing) for spatial visualization.
- Tourist Profile UI to expose XP, level, unlocked capabilities, and challenge state.

The mirror preserves a clean audit trail of development stages separated from the upstream collaborative repository.

---

## 2. Core Concepts & Domain Model

| Concept | Description |
|---------|-------------|
| Tour | Ordered list of checkpoints with stateful progression. |
| Checkpoint | Spatial or logical node; may host secrets / encounter triggers. |
| Secret | Hidden interactive element discoverable by tourist; awards XP. |
| Encounter | Event flow triggered by constraints (position, action, or progression). |
| XP / Level | Quantitative progression; gates advanced features (e.g. challenge creation). |
| Challenge | User-created task; submitted and reviewed (requires level threshold). |
| Tourist Profile | Dashboard of XP, level, progress summaries, challenge stats. |

---

## 3. Feature Highlights

- Angular Material + Bootstrap hybrid UI components.
- Map (Leaflet) integration for tours, checkpoints, route visualization.
- Leaflet Routing Machine for pathing between checkpoints.
- Tour launch & completion flow integrated with progression and secrets discovery.
- Encounter system foundational modeling plus completion logic.
- Challenge creation & review (gated by level).
- JWT-based authenticated flows (via `@auth0/angular-jwt`).
- Markdown rendering (via `marked` + `ngx-markdown`) for rich content (e.g. challenge descriptions).
- Internationalization scaffolding (via `@ngx-translate/core` and `@ngx-translate/http-loader`).

---

## 4. Technology Stack

| Layer | Tools / Libraries |
|-------|-------------------|
| Framework | Angular 16.2.x |
| UI | Angular Material, Bootstrap 5 |
| Mapping | Leaflet, leaflet-routing-machine |
| Auth | @auth0/angular-jwt |
| i18n | @ngx-translate/core + http-loader |
| Content | marked, ngx-markdown |
| Icons | FontAwesome |
| Language | TypeScript |
| Reactive | RxJS 7 |
| Build | Angular CLI |
| Testing (configured) | Karma + Jasmine (present but may have minimal or no spec coverage) |
| Package | npm |
| Styling | Global styles + Material theme + Bootstrap CSS |
| Tooling | Angular Devkit, Webpack (under the hood via CLI) |

---

## 5. Project Architecture (High-Level)

```
Explorer/
  angular.json
  package.json
  src/
    main.ts
    index.html
    styles.css
    app/
      core/
      shared/
      features/
        tour/
        checkpoint/
        map/
        secret/
        encounter/
        challenge/
        profile/
      services/
        api/
        auth/
        mapping/
      models/
      guards/
      interceptors/
    assets/
      i18n/        (for translation JSON files)
      images/
      icons/
```

Key Notes:
- Angular CLI standard structure (no custom build pipeline).
- Schematic configuration skips test file scaffolding for components (`skipTests: true`).
- Leaflet styles included via `angular.json` style array.
- Material theme + Bootstrap co‑exist (ensure style precedence management).

---

## 6. Development & Scripts

From `Explorer/package.json`:

```bash
# Install dependencies
npm install

# Start dev server (default: http://localhost:4200/)
npm start
# or explicitly
npm run start
# underlying: ng serve

# Build production
npm run build

# Watch development build
npm run watch

# Run tests (if/where specs exist)
npm test
```

Environment / Configuration:
- Production and development build profiles defined (`optimization`, budgets, source maps, vendor chunking).
- Internationalization extraction available via `ng extract-i18n` (configured builder).
- Consider adding dedicated scripts for linting and format if desired (ESLint not listed yet).

---

## 7. Map & Spatial Interactions

Implemented using:
- `leaflet` and `leaflet-routing-machine` for map rendering and route pathing.
- Checkpoints rendered as markers; integration commits reflect progressive layering (map in tour view, marker in modal, route display).
- Potential layering for secrets and dynamic encounter triggers.

Enhancement Opportunities:
- Marker clustering for dense tours.
- Offline caching for tiles (Service Worker / PWA integration).
- Custom icon sets for secret / encounter differentiation.
- Geofence triggers for auto-advancing checkpoint state.

---

## 8. Gamification & Progression

- XP gained via actions: completing checkpoints, discovering secrets, finishing encounters, successful challenge creation/review.
- Tourist Profile shows level & XP (commit: “dodat touristProfile za prikazivanje levela i xp-a”).
- Level gating (challenge authoring at level 10).

---

## 9. Encounters & Challenges

Encounters:
- Initial modeling + integration (commit theme: “feat/encounter-model-osnove”).
- Completion handling (“zavrsen encounter”) suggests finalized state transitions (start → active → resolved).

Challenges:
- Creation and review pipeline implemented when tourist reaches threshold (“kreiranje i review izazova…”).
- Review flow likely includes moderation steps (to be extended with rating/approval metrics).

---

## 10. Internationalization & Content

- `@ngx-translate/core` and `@ngx-translate/http-loader` included for runtime i18n.
- Recommended folder: `assets/i18n/<lang>.json`.
- Markdown support (via `marked` + `ngx-markdown`) enables rich descriptive fields (tour descriptions, challenge instructions).
- Extend: dynamic localization of map labels & encounter messages.

---

## 11. Security / Quality Practices

Current Foundations:
- JWT integration (`@auth0/angular-jwt`) for auth header injection.
- Angular’s HTTP module for centralized request handling.
- Skipped component tests (schematic config) → potential coverage gap.

---

## 12. Contributions by @milosmat (Full Coverage)

### Early Spatial & Tour Foundations
| Commit / PR | Focus |
|-------------|-------|
| [454bb2f2a8](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/454bb2f2a89889ffa02a2a9957e867ce54efdb42) | Small improvement groundwork. |
| [725d0c54ad](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/725d0c54adf94965055ced9de7a2fc66774f8080) | Feature: tour checkpoint display. |
| [22d1d75026](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/22d1d75026458af3a2b74ef47cb05bb89fbfd292) | Modal dialog error fixes. |
| [40f57cd819](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/40f57cd819781348ec20ef48e05b71ded8b9b722) | Merge conflict resolution. |
| [981041bca3](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/981041bca3942d4ec0d9186c7e7dfca3220de29b) | Merge dev → author tour detail feature. |
| [9c9467272f](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/9c9467272fb9c9d34d48f6445b2dcb6c75348606) (PR #6) | Restored equipment add button. |

### Map Integration & Tour Visualization
| Commit / PR | Focus |
|-------------|-------|
| [2d3927977d](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/2d3927977d4977a65df8e89affa9582531195d22) | Development sync before map integration. |
| [9e7829328a](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/9e7829328a2035cbb34dba79cc62e7dc7f073907) (PR #11) | Base map integration. |
| [fa2516873f](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/fa2516873f66694904356f8231a475286644f71c) | Tour checkpoint functionality deeper. |
| [9d1260e5df](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/9d1260e5dfb2f94e72b56bf8b4761260013660a5) (PR #16) | Tour displayed on map if checkpoints exist. |
| [91d72502e1](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/91d72502e18a1a503e9858007c971b4cb6cb200c) | Merge stabilization. |
| [78e715a842](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/78e715a842aec2b52dff6c616f90c4115d7a0436) | Map marker for checkpoint inside modal. |
| [6d79207c90](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/6d79207c9072c19da12d6b8d5c2d1daf67d75491) | Sync dev → feature map checkpoint/object branch. |

### Object / Map Expansion & Secret Mechanics
| Commit / PR | Focus |
|-------------|-------|
| [f1cbc79719](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/f1cbc79719ea6f93d5ed9270b2437a4c690252e5) | Added feature for using map for objects. |
| [1a171e3ec4](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/1a171e3ec4dbb8b7a327b5d5f6b137b73638d38f) (PR #23) | Merge: map usage for checkpoint & objects. |
| [04f629be72](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/04f629be726543d4097d77e73d9863db53ddfe53) | Secret discovery for checkpoints completed. |

### Tour Launch & Flow Refinement
| Commit / PR | Focus |
|-------------|-------|
| [a2dfa4917e](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/a2dfa4917ea5e9132ae9ba740a72a305503ce81d) | Initial tour start (“pokretanje ture”). |
| [6b5c2db5aa](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/6b5c2db5aa7a20f095b29507ceded8074e2dc8f4) | Additional tour start refinements. |
| [66641fa617](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/66641fa617d8bdc1a41dd9fdd7b1a19d3cc624d6) | Dev sync for tour start. |
| [e6b2ae60f4](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/e6b2ae60f4cfa3db8ed3cc1abad803a72526c87e) | Completed full tour starting flow. |
| [2066d06d1e](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/2066d06d1e0a2e59bd12746e1409b219ac6888e7) (PR #32) | Merge: all tour start features. |
| [298ad54524](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/298ad54524bf0efa3dccfcd009e3ee238f1e1667) | Sync dev prior to PR merge finalization. |
| [b3f238c3dd](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/b3f238c3dd9efab6311edda8192108696ce817ac) | Merge cleanup. |
| [2337ce16a6](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/2337ce16a629de3edfa0b8e79c0516fd82f68438) | Development branch sync into tour feature. |
| [8c78652298](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/8c78652298f98c4b47f8594a7aafa734269362bd) | Minor improvements (“sitnice”). |
| [67cbbfb0a2](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/67cbbfb0a26bc5e235d2ed3c8e09e777f0d7a173) | Merge fix cycle. |
| [d8e154650a](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/d8e154650a98af88c8f5f228f77c80e0f45b86a2) | Dev merges into tour start branch. |
| [d62c7fa35f](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/d62c7fa35fe7d3e3ac4bfa31ccae00ed57fba6d0) (PR #45) | Merge: tour start polishing. |

### Tourist Profile / Progression
| Commit | Focus |
|--------|-------|
| [ecdae80a87](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/ecdae80a8725f53609293a6a1321dbbf29ffa254) | Tourist Profile for level & XP display. |

### Encounter System
| Commit / PR | Focus |
|-------------|-------|
| [ef7287ba1e](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/ef7287ba1efe12572db8cbaf9ed9627c4a959e1d) | Encounter model basics branch work. |
| [533f8eaa18](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/533f8eaa18e6f93f581f702a0bd148abebbd8152) | Merge interplay with encounter logic. |
| [55a306fd59](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/55a306fd591e7c5943120e88fa6acb966ebcfbd5) | Hotfix. |
| [b6abd1152c](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/b6abd1152cc5eb8e13e9e3e5f82a2ded85b479fc) | Development sync. |
| [dd6dbdd8fb](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/dd6dbdd8fbc9e562f83f0deea98804d9d495f8b4) | Encounter completed logic (“zavrsen encounter”). |
| [b499275405](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/b499275405f1ada98172c37ba29225b2a53fb69e) (PR #55) | Merge: encounter model foundations. |

### Challenge Creation & Review (Level-Gated)
| Commit / PR | Focus |
|-------------|-------|
| [8b9f9b25fb](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/8b9f9b25fbc5e7b0e658f22a51b6aa24889b0206) | Creation & review of level 10 tourist challenges. |
| [dd50ba640c](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/dd50ba640cf221b654cec106b3571341e2bffe9d) | Dev sync before final challenge merge. |
| [b4a22817e9](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/b4a22817e90d8c2d43ff9b940c528d7afafcdc46) (PR #62) | Merge: challenge XP & review flow. |

### Stability / Hotfix / Integration
| Commit | Focus |
|--------|-------|
| [7faffa9018](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/7faffa901855ce61f104d3542cf5dc1f54edf22c) | Hotfix post merge. |
| [265a1ef225](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/265a1ef225b6c6045858d68651c8acb54471056e) | Branch merge (encounter + dev). |
| [b6192188ec](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/b6192188ec3ca9f9b30da81a26fc81438a9a3c20) | Development sync merges. |
| [8c78652298](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/8c78652298f98c4b47f8594a7aafa734269362bd) | Minor improvements. |
| [67cbbfb0a2](https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/commit/67cbbfb0a26bc5e235d2ed3c8e09e777f0d7a173) | Merge fix. |

> Full chronological history available via GitHub commit search:  
> https://github.com/milosmat/psw-fe-ra-2024-group-8-mirror/search/commits?q=author:milosmat+repo:milosmat/psw-fe-ra-2024-group-8-mirror

---

## 13. Roadmap / Potential Next Steps

| Area | Opportunity |
|------|-------------|
| Testing | Introduce spec coverage (unit & integration) for tour, map, encounter logic. |
| Performance | Lazy-load feature modules (Angular routing), optimize Leaflet layer redraw. |
| Auth | Refresh tokens & role-based route guards. |
| UX | Animated progression timeline; secret discovery feedback overlay. |
| Social | Peer challenge ratings, curated “featured tours”. |
| Analytics | Heatmap of checkpoint dwell times; secret discovery success rate. |
| Mobile | PWA manifest + service worker (offline tours). |
| Internationalization | Expand translations; dynamic locale switching persisted in profile. |
| Accessibility | ARIA labeling for map controls; high-contrast marker palette. |
| Moderation Tools | Admin panel for challenge / encounter content lifecycle. |

---

## 14. How to Contribute

1. Fork repository.  
2. Create feature branch: `git checkout -b feat/<name>`  
3. Keep branch updated: `git fetch origin && git merge origin/development`  
4. Follow Angular style guidelines (services injectable, OnPush change detection where viable).  
5. Write clear commit messages (imperative, scoped).  
6. Open PR: describe feature, link related commits / screenshots.  
7. Request review and address feedback promptly.  

Suggested Conventions:
- Use feature modules for isolation (`TourModule`, `MapModule`, `EncounterModule`).
- Strong typing for interfaces (no implicit `any`).
- Avoid business logic inside components—defer to services.
- Prefer Observables for async flows (unsubscribe via `async` pipe or takeUntil pattern).

---

## 15. License

MIT License.

---
---

Created with emphasis on accuracy, attribution, maintainability, and forward scalability.
