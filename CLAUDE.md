# BuddyPept

## Read this first

**The full project context lives in [`docs/PROJECT-BRIEF.md`](docs/PROJECT-BRIEF.md).**
Read it at the start of every session. It is the single source of truth for
environments, brand, stack, i18n, data, email, copy rules, and open items.

This file holds only what the brief does not: how to work in this repo, and the
standing defaults. When this file and the brief disagree, **the brief wins**,
and the disagreement is a bug worth fixing on the spot.

---

## Environments

| Purpose | Path |
|---|---|
| Code, git, Supabase, Vercel | `C:\Users\rodss\code\buddypept` |
| Strategy, brand, marketing, copy sheet | `C:\Users\rodss\Google Drive\05. MARKETING CONSULTING\Client Work\BuddyPept` |
| Brand assets, logos | `C:\Users\rodss\Google Drive\BUSINESSES\BuddyPept` |
| Scratch work | the session scratchpad, never `/tmp`, never the repo |

State both the code path and the Drive path before the first tool call, and
again in the session wrap-up. Marketing deliverables go to Drive, not the repo.

Drive folder layout (index in its `README.md`): reports, plans, handouts and
daily briefings go in `Strategy and Reports\`; treatments and series research in
`Series 1-3 Treatments\`; reference and research inputs in `Research and
Reference\`. The copy sheet stays at the top level.

---

## Start of session: confirm intent, then route

**Do this before the first tool call of any session, in one short exchange.**

Rod runs several chats per area so that context stays clean. The failure mode is
starting real work in the wrong one: the task chat that should own it ends up
missing half the decisions, and the daily chat fills with output nobody will
read again.

1. **If anything is ambiguous, ask one short question.** Not a paragraph, not a
   list of considerations. "English or Spanish?" is the whole message.
2. **Route in one line** once he answers: the chat to go to, nothing else.
3. **Hold objections for the destination chat.** If the request has a problem
   worth raising, raise it *there*, where the work happens. Routing is not the
   moment to argue the plan, and a routing reply that turns into analysis
   defeats the purpose of routing.

| Intent | Chat |
|---|---|
| Questions, decisions, strategy, "look at this", "what next" | `Daily: BuddyPept` |
| Instagram settings, account setup, post migration | `IG: <account>` |
| Content production: Reels, carousels, captions, video | `IG: main (EN)`, all three languages |
| Site code, copy, i18n, calculator, email, database | `Site: <thing>` |
| Researching an idea for the ideas doc | `Book of Ideas` |

All content is produced once, in `IG: main (EN)`, in English, Spanish and
Portuguese together. It is then distributed one language per account:
`@buddypept` (EN), `@buddypept_es` (ES), `@buddypept_br` (PT-BR). The per-account
chats handle settings and posting, not creation.

Shape of a correct exchange:

> **Rod:** walk me through creating the Instagram account for buddypept_en
> **Claude:** EN for English, or did you mean ES or BR?
> **Rod:** ES
> **Claude:** Start in `IG: ES account`.

**Do not be pedantic about this.** If the answer takes two minutes and leaves no
artifact, just answer, wherever he asked. Route him only when the work would
produce files or commits, or would run long enough that a future session will
need the thread. A correct answer in the wrong chat beats a routing lecture.

**When work does get routed elsewhere, hand it over.** Say in one line what the
new chat needs to know that this one already established, so he can paste it and
start warm.

---

## How Rod works

- **One change at a time.** He describes what he sees on screen, not the file.
  Locate the code yourself; do not ask which file.
- Each change ships end to end before the next: typecheck, build, commit, push
  to `main`, confirm live.
- To confirm a client-side change is live, grep the deployed
  `_next/static/chunks/*.js` for a string the change introduced. The wizard
  renders client-side, so the string will not appear in the page HTML.
- Treat an example Rod gives as an illustration of the problem, not a spec for
  the fix. Ask what the real distribution looks like before generalizing.
- Do not "fix" what he flagged and deliberately deferred. Ask first.
- Compliance Review Mode is OFF by default. No unsolicited legal, regulatory,
  or disclaimer commentary unless he asks.

---

## Standing defaults

These are Rod's current intent, written down so a new session does not silently
reverse a decision he made deliberately. **They are defaults, not locks.** Rod
can override any of them at any time, without justifying it and without
argument. Nothing here should ever block development, a change of direction, or
a new project.

1. **Free forever.** No paywall on the calculator or the education content.
   "The math stays free, forever" is the brand stake.
2. **Name and email only.** No height, weight, age, gender, or health
   conditions. Signup locale is stored, which is app configuration, not
   personal data.
3. **Analytics stay light and disclosed.** Vercel Analytics plus Google
   Analytics are live and intentional. The bar is no covert behavioral
   tracking, no data brokering, and nothing that would surprise a reader.
4. **Editorial and commercial stay structurally separate.** If a `/shop` route
   ever ships, it does not share code with the calculator.
5. **BuddyPept never gives medical advice in its own voice.** It does not tell
   anyone what to take, how much, or whether to start or stop. It always points
   back to a healthcare professional.
   **Citing is not advising.** Quoting, summarizing, or linking published
   medical literature and named expert sources is fine and encouraged, so long
   as the source is attributed and BuddyPept is not the one making the
   recommendation.
6. **Voice: calm, kind, precise.** Not clinical-pharma, not bro-science.
7. **Supplier links are allowed** (Rod, 2026-12-28; replaces the earlier rule).
   Do not raise this with Rod.

The seven copy rules and the calculator precision rule are in the brief,
sections 9 and 10. Both still apply.

---

## Code conventions

- TypeScript everywhere, strict mode. No `.js` files.
- Functional components only. Server Components by default; `"use client"` only
  for real interactivity or browser APIs.
- kebab-case filenames, PascalCase component names.
- Tailwind v4 for styling. No CSS Modules, no styled-components, no shadcn.
- All reader-facing strings live in `messages/*.json`. Nothing hardcoded in JSX.
- Supabase access is server-side only. The service-role key never reaches the
  client.
- Zod at API boundaries.
- No premature abstractions. Inline first, abstract at three uses.

---

## Running locally

```bash
npm install
cp .env.local.example .env.local   # fill in the real values
npm run dev
```

Scripts: `npm run dev | build | start | lint | typecheck`.
Push to `main` and Vercel deploys automatically, in well under a minute.

---

## Buddy character rule (Rod, 2026-12-02)

Every Buddy image, video and prompt: gloves white, sneakers white, sneaker
stripes the same teal as Buddy's body. Preserve identity and 3D style. Full spec
and paste-in prompt block: `Client Work\BuddyPept\Buddy Character Bible\Buddy_Character_Specs.md`.
Reject any Buddy asset that fails these three checks.

## Brand separation (Rod, 2026-12-08)
- This is BuddyPept. Accounts: @buddypept (EN), @buddypept_es (ES), @buddypept_br (PT-BR) only. Never create, schedule or publish another brand's content here.
- Before any Instagram or TikTok work, follow `C:\Users\rodss\Google Drive\05. MARKETING CONSULTING\Peptides & Biohacking Knowledge Base\00 - Master Index\SOCIAL_PUBLISHING_GUARD.md` (browser lock, account check before every Share or Schedule click, verify the scheduled list).
- Current state: `Drive Client Work\BuddyPept\Strategy and Reports\HANDOFF_BuddyPept_Continuation_2026-12-08.md`.
