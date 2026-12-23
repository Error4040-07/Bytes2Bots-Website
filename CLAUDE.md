# Bytes2Bots Website

Website and quiz portal for the Bytes2Bots event. `overview` is the source of truth for requirements; read it before starting a feature. If it is ambiguous or marked TBD, ask rather than guess.

## Git workflow

- Build every feature in its own branch, created from an up-to-date `main` (e.g. `landing-page`, `team-registration`).
- Keep a branch to its one feature. Unrelated work gets another branch.
- A branch is merged only when the feature is fully done **and tested by a human**. Passing builds, lint or automated checks do not count as human testing.
- **Claude never merges.** The user does all merges manually. Do not merge into `main`, merge a PR, or enable auto-merge.
- Do not commit feature work directly to `main`.
- When a feature is ready, say so and list what the human should test.

## Layout

- `overview`: product requirements
- `landing/`: Next.js public landing page (built on the `landing-page` branch; absent from `main` until merged)

## Planned stack (from `overview`)

- Next.js, hosted on Vercel with a custom domain
- Firebase
- Participants: individual login with email or UID + password
- Admins: OAuth login. Roles: Super Admin, User Admin, Problem Admin
- Problem attachments: GitHub / Google Drive / MediaFire links, no S3 bucket
- Quiz portal: server-side rendered, protected leaderboard

## Rules

- Enforce auth, roles and answer checking on the server. Right-click/key blocking and JS obfuscation are deterrents only; never send correct answers to the client.
- Never commit secrets. Use `.env.local` and Vercel environment variables.
- Do not invent event facts (dates, prizes, venue, contacts, rules). Use visible placeholders until the user supplies them.
