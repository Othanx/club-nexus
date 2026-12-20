# Club Nexus

A Uganda-first network connecting school clubs, student leaders, independent organisations, events, opportunities and venues.

## Current foundation

- Responsive dark / emerald dashboard and horizontal featured-club slider.
- Member and organisation registration pages.
- Password hashing with bcrypt and signed, HTTP-only session cookies.
- Pending-review onboarding for all new accounts.
- Organisation application approval and member account review in the protected admin area.
- Prisma data model for schools, clubs, organisations, events, venues, venue requests, connections, admin appointments and audit logs.
- Founder bootstrap endpoint with a server-only secret, allowlisted email and password hashing.
- Venue hosting request interface and independently organised event directory.
- No public registration path can assign Founder or other platform-admin roles.

## Required environment

- Node.js LTS
- PostgreSQL
- `DATABASE_URL`
- `AUTH_SECRET` (at least 32 characters, private)
- `BOOTSTRAP_SECRET` (a separate long random secret, private)
- `FOUNDER_EMAIL` (the founder's controlled email address)

Copy `.env.example` to `.env`. Generate secrets separately:

```bash
openssl rand -base64 48
```

Never commit real environment secrets or place them in frontend code.

## Local setup

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Open http://localhost:3000.

For production, use a managed PostgreSQL database with backups and use Prisma migrations rather than relying on repeated schema pushes. Configure the same environment variables in Vercel before enabling registration.

## Initialise the Founder account

After configuring the database and secrets, call `POST /api/bootstrap` from a trusted environment. The JSON body must contain:

```json
{
  "secret": "YOUR_BOOTSTRAP_SECRET",
  "email": "the-exact-address-in-FOUNDER_EMAIL",
  "displayName": "Club Nexus Founder",
  "password": "a-unique-strong-password"
}
```

The endpoint can initialise one Founder only. It stores a bcrypt password hash and writes an audit record. Do not put the bootstrap secret in a browser form, frontend code, source control or public documentation. Disable or remove the bootstrap endpoint after the Founder account is initialised.

## Account behaviour

- Individual accounts register as pending. The actual platform role remains `CLUB_MEMBER`; requested president/patron roles are claims awaiting separate verification.
- Organisation accounts create a pending organisation and a pending representative account.
- Administrators can approve or reject pending individual accounts and organisation applications from `/admin`.
- Approving an organisation activates its representative account. Rejected applications are suspended.
- Login uses a signed, HTTP-only, same-site cookie. Suspended accounts cannot sign in.
- The admin page checks the signed-in user's role and active status on the server.

## Governance and safeguarding

- Founder retains final approval over major platform decisions.
- Committee administrator appointments require joint Founder and Deputy Administrator approval.
- Each administrator uses an individual account with role-based permissions.
- Privileged review decisions are written to the audit log.
- School leadership claims are not automatically granted when an account is approved.
- Student profiles should expose minimal information; student-to-adult communication must use verified, supervised channels.
- Add email verification, password recovery, request throttling, stronger monitoring and a documented moderation/appeals process before public launch.

## Authenticity policy

- Never invent events, dates, organisers, venues, attendees, testimonials, partnerships, ratings or statistics.
- Prefer photographs and announcements from the relevant organiser's official website or social channels, with permission and credit where appropriate.
- If an authentic image is unavailable, use a neutral placeholder or no image.
- Clearly mark unverified submissions and demo content.

## Current limitations — not yet production ready

Authentication routes and database-backed account review have been added, but they will not operate until a real PostgreSQL database and the required Vercel environment variables are configured and the Prisma schema is pushed/migrated. There is not yet an email verification or password-reset flow, rate limiting, a full granular permission matrix, or complete live messaging/connection and venue booking workflows. The event and club dashboard still contains preview content that must be replaced by verified records before public release.
