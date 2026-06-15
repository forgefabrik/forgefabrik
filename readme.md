# BKG — Blueprint. Kinetic. Genesis.

**Build it. Play it. Launch it.**

BKG ist ein KI-gestütztes Game-Development-Studio, das Nutzer von einer ersten Spielidee bis zu einem spielbaren, getesteten, exportierbaren und veröffentlichungsbereiten Retro-Pixelgame führt.

## Quickstart

### Voraussetzungen

- Node.js >= 20.12.0
- pnpm >= 9.0.0
- Docker & Docker Compose
- Git

### Installation

```bash
pnpm install --frozen-lockfile
```

### Umgebungsvariablen

```bash
cp dev-vars-example .env.local
```

### Datenbank und Infrastruktur starten

```bash
pnpm docker:up
pnpm db:migrate
pnpm db:seed
```

### Entwicklung starten

```bash
pnpm dev
```

## Monorepo-Struktur

```
bkg/
├── apps/
│   ├── web/                 # Next.js-App (Frontend + API)
│   └── jobs/                # BullMQ Worker
├── packages/
│   ├── ui/                  # Shared UI-Komponenten
│   ├── database/            # Prisma-Schema + Client
│   ├── contracts/           # Zod-Schemas und Typen
│   ├── validation/          # Gemeinsame Validatoren
│   ├── auth/                # Auth.js-Integration
│   ├── ai/                  # Provider-Adapter (OpenRouter, Kilo)
│   ├── agents/              # Agentenlogik und Workflows
│   ├── live-events/         # WebSocket/SSE Server
│   ├── voice/               # TTS/STT-Engine
│   ├── game-docs/           # Game-Spec-Docs-Workflow
│   ├── game-engine/         # Browsergame-Runtime
│   ├── pixel-engine/        # Pixel-Art-Engine
│   ├── animation-engine/    # Animationssystem
│   ├── level-engine/        # Level-Bearbeitung
│   ├── audio-engine/        # Audio-Wiedergabe
│   ├── observability/       # Logging, Metrics, Tracing
│   ├── config/              # Konfigurationsverwaltung
│   ├── testing/             # Test-Helpers und Fixtures
│   └── sandbox/             # AlmostNode-Adapter
├── docs/
│   └── release-evidence/    # Release-Reporte und Evidence
├── migrations/              # Legacy-Migrationen
├── scripts/                 # Hilfsskripte
├── tests/                   # Integration/E2E-Test-Orchestrierung
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── docker-compose.yml
└── dev-vars-example
```

## Scripts

```bash
pnpm install --frozen-lockfile
pnpm format
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm test:unit
pnpm test:integration
pnpm test:e2e
pnpm test:accessibility
pnpm build
pnpm build:web
pnpm build:jobs
pnpm scan:secrets
pnpm scan:dependencies
pnpm validate:database
pnpm validate:structure
pnpm validate:game-docs
pnpm validate:discussion
pnpm validate:consensus
pnpm docker:up
pnpm docker:down
pnpm db:migrate
pnpm db:seed
```

## Lizenz

Proprietär — BKG Development
