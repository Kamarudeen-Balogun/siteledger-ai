# SiteLedger AI

**Turn voice notes or site photos into a confirmed, costed daily report.**

Built by [CodeFlowX](https://codeflowx.dev) — **Kamarudeen Balogun**, civil engineer and AI & automation builder. [GitHub profile](https://github.com/Kamarudeen-Balogun).

[Open SiteLedger](https://siteledger-ai.vercel.app) · [View the fictional demo](https://siteledger-ai.vercel.app/reports/demo) · [Telegram bot](https://t.me/SiteLedgerNGbot)

On a building site, yesterday's work can become tomorrow's payment argument. SiteLedger records what was done, checks the quantities with a person, costs them against the project's Bill of Quantities (BoQ), and preserves the approved record with its photos.

The Nigerian demonstration uses naira, Nigerian English and Pidgin. Private projects select their own currency and timezone. Rates come from the supplied BoQ; the AI never invents a price or converts currencies.

## Contents

- [See the product](#see-the-product)
- [How it works](#how-it-works)
- [Try it before creating an account](#try-it-before-creating-an-account)
- [Accounts, projects and Telegram](#accounts-projects-and-telegram)
- [Current build status](#current-build-status)
- [Project ledger and BoQ](#project-ledger-and-boq)
- [Run locally](#run-locally)
- [Verify the build](#verify-the-build)
- [Architecture](#architecture)
- [Kiro evidence](#kiro-evidence)
- [Preview deployments](#preview-deployments)

## See the product

### Desktop

<img src="docs/images/landing-desktop.png" width="760" alt="SiteLedger landing page: headline 'The day's work. With the money attached.', with buttons to try a private site record, sign in or create an account, and a sample locked report card for the 4-Bedroom Duplex, Lekki Phase 1, totalling 1,495,300 naira">

The public landing page explains the workflow and opens the fictional sample or private account access. About, Help/FAQ, Contact, Privacy and Terms share its navigation. Account, project, team and report screens also adapt to desktop widths.

<img src="docs/images/today-desktop.png" width="760" alt="Desktop Today diary for Test Duplex — Ajah: Add today's work, Send via Telegram, Awaiting review, and Work Progress measured at 2.3% complete with 551,000 naira earned">

The work diary for a project shows today's notes, what is awaiting review, and measured work progress from locked reports. Saved notes lead directly to review; un-costed recordings stay as drafts until they are costed.

<img src="docs/images/ledger-desktop.png" width="760" alt="Desktop BoQ and rates for Test Duplex — Ajah: contract ledger allocation 23,905,000 naira against a 25,000,000-naira contract sum, 2.3% earned, 551,000 naira to date">

The project ledger shows the contract sum, value earned from approved reports and the unallocated contingency in a ruled BoQ table. Rates that move by five times or more from their previous version are flagged for review.

<img src="docs/images/report-desktop.png" width="760" alt="Locked daily site report for 26 November 2026, Ajah, Lagos: permanently sealed into the dispute log, approved, costed from the contract BoQ">

The locked daily site report for 26 November 2026, Ajah, Lagos: permanently sealed into the dispute log, approved and costed from the contract BoQ.

### Mobile

<img src="docs/images/account-confirmation.png" width="360" alt="Mobile signup confirmation with email-code entry and professional-name confirmation"> <img src="docs/images/private-trial.png" width="360" alt="Mobile private trial showing its 24-hour expiry, unverified guest notice and 261,000-naira draft value using illustrative demo rates">

On the left, mobile signup confirmation with email-code entry and professional-name confirmation. On the right, the private trial showing its 24-hour expiry, unverified guest notice and ₦261,000 draft value using illustrative demo rates. The work screens are mobile-first: the same diary, confirm and report flows fit a 390px phone.

These screenshots use a disposable test project. Construction images are labelled synthetic demonstrations, not genuine site evidence. [Photo provenance](public/demo/photos/PROVENANCE.md).

## How it works

1. **Choose your project.** Open the website or Telegram landing page. Sign in, or choose Open your projects when your session is active. Only authorized projects appear.
2. **Send the day's work.** Record/upload a voice note, add 1–5 photos, or use both. Empty notes are rejected. The web diary keeps queued files on your device when data drops.
3. **Check the extraction.** Review work items, quantities, crew, materials, delays and possible photo findings. Enter photo-only quantities yourself. Edit uncertain values and dismiss suggestions you disagree with.
4. **Confirm and cost it.** The engine uses confirmed quantities and supplied BoQ rates to calculate cost, cumulative quantities, completion, variance and productivity.
5. **Review the report.** Open its web view or download the A4 PDF with costs, photos, observations and signature blocks.
6. **Approve and preserve it.** A PM approves the current draft in a separate action. Locked originals cannot be edited or deleted; corrections become linked amendments.

```mermaid
flowchart LR
    A[Voice note, photos, or both] --> B[Voice extraction and possible photo findings]
    B --> C[Human quantities, review and confirmation]
    C --> D[BoQ costing engine]
    D --> E[Draft report and PDF]
    E --> F[PM approval]
    F --> G[Locked dispute log]
    G --> H[Linked amendments]
```

For example, the brief's illustrative blockwork rate is ₦14,500/m². A confirmed 18 m² produces **₦261,000**. Changing an AI suggestion cannot set that rate. The costing engine only ever runs on confirmed values.

## Try it before creating an account

Open `/trial` from **Try a private site record** on the landing page. Complete
the bot check and accept the visible **24-hour expiry**. Upload one voice note
with zero to three photos, review the extracted quantities and cost a draft
against the labelled, illustrative NGN demo BoQ. Audio is limited to 3 MiB;
each compressed JPEG is limited to 1 MiB. Trial starts, storage and processing
are limited to keep the free services bounded. AI failure allows manual entry.

This cropped screenshot comes from the disposable browser test. Guest work is
private to its original browser session. Approval, locking, client PDF export
and team access require a verified account.

To retain the work, sign up or sign in from that same browser and choose
**Save this work** before expiry. Confirm the handover dialog. The app creates
a separate private demo project, preserves the original media, guest edits and
attribution, and consumes the handover once. Confirm the quantities under your
professional name before ordinary approval. An account cannot recover an
unsaved trial after its required session is lost or expires.

## Accounts, projects and Telegram

Create an email/password account, enter its signup email code, and confirm the professional name to appear on records. Recovery uses a separate email code. Names and roles are snapshotted at confirmation, approval and amendment; profile edits preserve old attribution.

First-time Telegram users tap **Open SiteLedger** to use the same secure signup/sign-in form. Keep passwords in that HTTPS form. Website and Telegram access connect through explicit consent and proof of both identities, with expiring, single-use challenges. Existing profiles can be combined deliberately while retaining historical records and permissions.

For an existing Telegram user, send `/account`, open the Mini App and create
email/password access or sign in. Confirm any signup email code, then use
**Connect this Telegram account → Connect Telegram** with explicit consent.
To keep two test users separate, use two different emails. One website account
supports one active Telegram link. The [Help page](https://siteledger-ai.vercel.app/help) explains these steps.

| Command | What it does |
|---|---|
| `/start` | Get started or see your active project |
| `/account` | Sign in, recover access or manage your connection |
| `/projects` | Choose an authorized project |
| `/today` | Open today's latest note or costed report and item progress |
| `/reports` | Open saved project records |
| `/help` | See the intake and confirmation steps |
| `/logout` | Disconnect Telegram access while preserving records |

Type `/` in the bot chat to see these suggestions. The setup script publishes
and verifies default/private-chat and English menus through Telegram's API,
which updates the same settings as BotFather. Manual `/setcommands` setup is
unnecessary.

Interrupted Telegram uploads retain their original receipts. After access is restored, select the original project and use `/today` to resume queued media. Retries preserve the submission and never overwrite evidence.

| Project access | Permissions |
|---|---|
| Foreman | Submit, confirm, read and amend their own records |
| PM | Submit and confirm; review project records and approve reports |
| Owner | A PM with invitations, membership, ownership transfer and archive/restore controls |

An account can be a foreman on one project and a PM on another. A solo owner/PM can record, confirm and approve their own work through separate actions with honest attribution. Knowing a project code grants no access.

Invitations target a verified email, specify a role, expire after seven days and succeed once. Owners can cancel them. Removal immediately blocks new report, PDF and media requests. Archiving blocks new work while preserving authorized read access; the owner can restore the project.

Consequential account, team and report actions show a review dialog before
saving. Cancel or Escape keeps the action unsaved and returns focus to its
button. Custom unavailable-page screens offer account/project navigation and
retry guidance without exposing private error details.

## Current build status

The core voice/photo → confirmation → costing → PDF → locked log flow is implemented and live, along with private accounts, projects, teams, secure Telegram linking and recovery, six public pages, the private 24-hour trial with verified account handover, and desktop layouts on every screen. Production is deployed on Vercel at [siteledger-ai.vercel.app](https://siteledger-ai.vercel.app).

New projects start with an **empty BoQ**; saved trials receive their frozen demo BoQ. The supplied-rate editor, private project ledger and task 12 polish are implemented. Email verification accepts the full Supabase code, including eight digits. GitHub is connected to Vercel: pushes to `main` deploy production, and review branches get previews. Work screens include Back, persistent phone navigation and Telegram's native Back button. Account settings and project overview, records, progress and team administration use focused views; locked-report amendments open separately. Public-page, static-PDF, navigation and unauthenticated access checks pass; task 13 awaits the builder's full phone flow over mobile data. [Deployment and phone-check steps](docs/production-deployment.md). The Kiro write-up and narrated demo video targeting **2:50** follow in task 14. See [the ordered tasks](.kiro/specs/siteledger/tasks.md) and [PROJECT_BRIEF.md](PROJECT_BRIEF.md).

The public `/reports/demo`, `/log/demo` and demo summary expose only the original fictional seed, excluding genuine uploads, private amendments and live totals. Rates are **illustrative, not live market prices**; use QS-verified rates for real work.

## Project ledger and BoQ

Open **Your projects → Open project records** to see the contract sum, value
earned from approved reports and variance flags. BoQ progress is grouped by
section. Drafts are excluded; foremen see only their own locked work. Each
project displays its own currency, with no combined foreign-currency total.

A PM chooses **Manage BoQ and rates → Add BoQ item** to enter the supplied item
code, description, section, unit, quantity and rate. Review the save dialog
before confirming. Existing items have an Edit action. Rates remain exact
decimal values; quantities accept up to four decimal places. A measurement
unit becomes fixed once used in confirmed work.

Rate edits apply to new and rebuilt drafts. Earlier approved amounts and PDFs
keep their saved rates; the ledger's earned value retains those original costs.
Current BoQ quantities determine progress, so quantity revisions can change
completion and overrun flags. No dated plan is supplied; flags mark quantities
exceeding the BoQ. Archived projects are read-only until their owner restores them.

Demo and saved-trial BoQs remain labelled **Demo rates — verify before real use**.

## Run locally

Requirements: Node.js 20.9+, npm, Docker and Supabase CLI. Browser acceptance also needs Chromium.

```sh
git clone https://github.com/Kamarudeen-Balogun/siteledger-ai.git
cd siteledger-ai
npm ci
supabase start --exclude "analytics,edge-runtime,functions,imgproxy,inbucket,meta,realtime,studio,vector"
node scripts/configure-local-env.mjs
npm run dev
```

Open <http://localhost:3000>. The local Supabase project is `siteledger-ai`, using API/Postgres ports **55421/55422**. A fresh stack applies migrations and then the seed. The environment helper preserves an existing `.env.local` and prints no keys.

Use `.env.example` for variable names. Fill the three Supabase values from this project's settings, then configure these services.

| Service | Setup |
|---|---|
| Supabase Auth | Enable email/password and Confirm email; configure custom SMTP, three code templates and the Before User Created hook |
| Turnstile | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in the app; matching secret in Supabase's native CAPTCHA settings and `TURNSTILE_SECRET_KEY` for trial Siteverify |
| Groq | `GROQ_API_KEY` for primary transcription/extraction |
| Gemini | `GEMINI_API_KEY` for photo analysis and optional transcription fallback |
| GonkaRouter | Optional extraction fallback; starter tokens are finite |
| Telegram | Bot token, webhook secret and HTTPS `SITELEDGER_APP_URL` |

Follow [the email and CAPTCHA setup guide](docs/account-email-setup.md). Custom Resend SMTP avoids relying on Supabase's development sender. SiteLedger's sender is separate from the builder's LeadFlowX sender; allowances are shared across that Resend account. No paid upgrade or automatic top-up is configured.

The [Turnstile integration notes](docs/turnstile-siteverify.md) explain the
existing widget, exact hostname/action checks and verified replay rejection.
Account tokens are redeemed by Supabase; trial tokens are redeemed by the app.

For a development bot, keep the HTTPS tunnel and app running, then:

```sh
npm run telegram:set-webhook -- https://your-app-origin
npm run telegram:configure-menu
npm run setup:verify
```

Menu setup verifies the bot, webhook, account page and database functions before publishing the commands in default/private-chat and English scopes. The project Team page issues a 10-minute code. Open it in Telegram or send it with `/link`, then confirm on the website. Regenerating invalidates the previous code. Use `/projects` to choose an authorized project in chat or `/project CODE` to switch directly.

### Offline use

Open your authorized diary online once before taking it offline. Recordings stop at 90 seconds; Ogg, MP3, M4A, WebM and WAV uploads must be below 3 MiB. Photos become JPEGs below 1 MiB each.

Queued files stay in IndexedDB and retry when the diary reconnects or reopens. They retain the captured project, timezone and date. Removal or archival blocks sending and keeps files. Closing the tab does not run a background upload; reopen the diary to continue. Private reports, APIs and media are never cached by the service worker.

## Verify the build

```sh
npm run lint
npm run typecheck
npm run test:costing
npm run test:account
npm run test:dashboard
npm run db:check-dashboard
node --conditions=react-server --import tsx --test tests/trial.test.ts
node scripts/check-database.mjs tests/trial.sql
npm run db:check-account-identity
npm run db:check-account-projects
npm run db:check-account-records
npm run db:check-account-telegram
npm run db:check-account-web
npm run db:check-fresh
npm run build
npx playwright install chromium
npm run test:account-browser
node scripts/verify-public-pages.mjs
npm run preview:account-emails
```

Browser acceptance uses a disposable clone with separate native Auth, SMTP, REST and media fixtures. It checks signup/recovery codes, linking, invitations, confirmation, costing, locking/PDF, offline reload/retry and removal, plus private trial capture, replay denial, handover cancellation and verified approval. Trial Siteverify uses a fixture loaded only into the disposable process. It does not send Resend emails or write genuine evidence. Older report/log/photo/web browser command names now run this account-aware suite.

Artifacts remain under ignored `supabase/.temp/task-10a/`. [Task 10A evidence](.kiro/specs/siteledger/task-10a-handoff.md), [task 10B evidence](.kiro/specs/siteledger/task-10b-handoff.md) and [task 11 evidence](.kiro/specs/siteledger/task-11-handoff.md) record actual checks. Offline emulation and scripted findings establish workflow behavior, not real-site speech or defect accuracy. [Language coverage](docs/voice-languages.md) separates provider support from tested recordings.

Public page verification uses a running local preview on port 3011. Set
`SITELEDGER_PUBLIC_QA_URL` to another localhost origin when needed. It checks
390/768/1440px layouts, internal links, keyboard controls and the labelled cost
illustration; screenshots are saved in `supabase/.temp/task-10a2/`.

## Architecture

| Layer | Implementation |
|---|---|
| Web | Next.js App Router, TypeScript, Tailwind |
| Data/media | Supabase Postgres and private Storage |
| Accounts | Native Supabase Auth with opaque HttpOnly app sessions |
| AI | Server-only `transcribeAndExtract()` and `analysePhoto()` |
| Money | Pure exact-decimal `costReport(items, priceList)` |
| Reports | Web documents and server-generated React PDFs |
| Intake | Telegram webhook and IndexedDB web queue |
| Evidence | Immutable locked reports, amendments and separate admin audit |

Source: `app/`, `components/`, `lib/`. Schema, seed and templates: `supabase/`. Verification: `tests/`, `scripts/`. Secrets stay outside Git and client code.

## Kiro evidence

Kiro was used visibly through the build, and everything below is backed by a file in this repo. Nothing here is claimed from memory.

**Specs.** The build ran from Kiro specs in `.kiro/specs/siteledger/` — `requirements.md`, `design.md` and `tasks.md`, all sourced from `PROJECT_BRIEF.md`. Kiro reviewed the finished work task by task against the brief: [task 4](.kiro/specs/siteledger/task-4-review.md) (transcription and extraction), [task 5](.kiro/specs/siteledger/task-5-review.md) (human confirm screen), [task 6](.kiro/specs/siteledger/task-6-review.md) (costing engine), [task 7](.kiro/specs/siteledger/task-7-review.md) (daily reports and PDF), [task 8](.kiro/specs/siteledger/task-8-review.md) (approval and append-only dispute log), and [task 14](.kiro/specs/siteledger/task-14-review.md) (SEO and link previews, 1 December 2026).

**Steering.** `.kiro/steering/` holds `product.md`, `tech.md` and `costing-rules.md`. The costing rule is the one that shapes the product: the AI never sets a price — costing is deterministic from the confirmed quantities and the supplied BoQ rates.

**Hooks.** Two hooks are defined in `.kiro/hooks/`: `lint-on-save.json` and `costing-test-on-save.json`. [The hook investigation](docs/kiro-hook-follow-up.md) distinguishes manual commands from unobserved automatic execution. Automatic hook execution was never observed, so it is not claimed.

**Crew.** Four Crew agent roles are defined in `.kiro/agents/`, one real example each from the repo's history:

- **Voice** (`voice-agent.md`) — the task 4 review checked the transcription and extraction code end to end and caught that its first draft still described the old OpenAI provider; the code had moved to a single Gemini model (`gemini-3.5-flash-lite`) and the review was re-done against the real provider.
- **Vision** (`vision-agent.md`) — the role's output is the photo findings shown on the confirm screen for a human to accept or dismiss; the task 5 review checked that screen, including the photo display and confidence highlighting.
- **Costing** (`costing-agent.md`) — the task 6 review checked the pure `costReport(items, priceList)` engine and its decimal helpers against the brief's price list, confirming no price is ever invented.
- **Safety** (`safety-agent.md`) — the task 8 review checked PM approval/lock and the append-only amendment log, confirming a locked original can never be edited or deleted.

Crew execution itself was not observed end to end, so it is not claimed — the roles, their specs and the reviews are what the repo shows.

**MCP.** The Supabase schema, seed and intake migrations were applied through the scoped `supabase_siteledger` MCP on 18 November 2026 (recorded in the design spec). Those changes were built and checked with Codex; Kiro execution is recorded separately when it happens. The live project runs on a new Supabase account; an existing MCP account was excluded.

**Credits.** The initial 50 free credits were exhausted on 21 November 2026. The 4,000-credit grant requested on 18 November never landed. The monthly 50 free credits reset on 1 December 2026 and were used for the task 14 review.

**Task 14 review.** On 1 December 2026 Kiro reviewed the SEO and link-preview work at head `5ac9efb`: all eight public pages passed, with per-page titles, descriptions and URLs matching their own pages, and the demo figures recomputed from the data (₦1,495,300 on the sample report, ₦14,360,800 on the demo log). It found one issue — the account routes (`/account/confirm`, `/account/recover`, `/account/feedback`) lacked page-level `noindex` — which was fixed in `6a3a3679` and verified live.

Codex work is identified separately in handoffs and is not presented as Kiro work.

Submission target: **3 December 2026**. Deadline: **4 December 2026, 23:00 WAT**, as recorded in the brief.

## Preview deployments

Sign-in on a preview deployment needs three variables set for the Preview environment, with the values for the project's Supabase project: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`. `NEXT_PUBLIC_*` values are baked in at build time, so changing one only takes effect on the next deployment.
