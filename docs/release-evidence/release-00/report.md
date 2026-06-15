# Release-00 — Monorepo und Toolchain

## Status

pass

## Release-Ziel

Monorepo mit pnpm und Turborepo aufsetzen, Apps scaffolden, Packages einrichten, Toolchain verifizieren.

## Ausführung

- Monorepo-Root erstellt: `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig*.json`, `.gitignore`
- Docker-Infrastruktur skaliert und mit Port-Überdeckung via Umgebungsvariablen konfiguriert: `docker-compose.yml`
- Apps scaffolded: `apps/web`, `apps/jobs`
- Shared Packages erstellt: 22 Stück inklusive `events` und `utils`
- `pnpm install --no-frozen-lockfile` erfolgreich
- `pnpm typecheck` erfolgreich nach Behebung `allowUncheckedIndexedAccess` → `noUncheckedIndexedAccess` in `tsconfig.json`

## Stack-Entscheidungen

- **Ausgeschlossen:** Rust und WASM gemäß verbindlicher Nicht-verhandelbarer Regeln
- **Verwendet:** TypeScript Strict Mode, Next.js App Router, Prisma, PostgreSQL, Redis, BullMQ

## Befehle

```bash
pnpm install --no-frozen-lockfile
pnpm typecheck
```

## Ergebnisse

- Installation: pass
- Typecheck: pass
- Build: nicht ausgeführt
- Tests: nicht ausgeführt

## Bekannte Probleme

- ESLint-Check auf Root-Level noch offen
- Keine produktionsreifen Builds ausgeführt
