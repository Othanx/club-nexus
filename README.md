# Club Nexus starter

A dark, responsive Next.js starter for the Uganda-first school club network.

## Included in this starter
- Dark emerald discovery dashboard UI
- Initial Prisma data model for users, schools, clubs, organisations, connections, admin appointments and audit logs
- Founder bootstrap endpoint guarded by a server-only secret and an allowlisted founder email
- No public route for assigning Founder privileges

## Requirements
- Node.js LTS
- PostgreSQL database
- VS Code (recommended)

## Setup

1. Extract the ZIP and open the `club-nexus` folder in VS Code.
2. Open Terminal in VS Code.
3. Install packages:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` and fill in a PostgreSQL connection string.
5. Generate a long bootstrap secret:

   ```bash
   openssl rand -base64 32
   ```

   On Windows PowerShell, you can also generate one with:

   ```powershell
   [Convert]::ToBase64String((1..48 | ForEach-Object { Get-Random -Maximum 256 }))
   ```

   Put it in `BOOTSTRAP_SECRET`. Set `FOUNDER_EMAIL` to an email address you control.

6. Create the database tables and Prisma client:

   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

7. Start the development server:

   ```bash
   npm run dev
   ```

8. Visit http://localhost:3000.

## Founder bootstrap

The endpoint is `POST /api/bootstrap`. It can initialise exactly one Founder account and only for the email in `FOUNDER_EMAIL`. It requires the secret in the request body:

```json
{
  "secret": "YOUR_BOOTSTRAP_SECRET",
  "email": "founder@example.com",
  "displayName": "Club Nexus Founder"
}
```

Do not expose this secret in frontend code, commit it, or share it. Invoke the endpoint only from a trusted local/admin environment. Remove or disable the bootstrap route after the founder account is securely initialised.

**Important:** This endpoint creates the founder role record, but does not itself implement login, password handling, sessions, email verification, or production-grade account recovery. Add and test an authentication provider before allowing anyone to sign in. The dashboard currently uses sample content and is not yet connected to live database records.

## Governance rules to implement next
- Committee admin appointment: both Founder and Deputy Administrator approvals required.
- Founder retains final approval on major platform decisions.
- Every administrator has an individual account and least-privilege permissions.
- Record privileged actions in AuditLog.
- Keep student-to-adult communication within verified, supervised channels.


## Current product preview

The project now includes:
- Main Club Nexus dashboard with horizontal featured-club slider.
- Branded sign-in page at `/login` and registration page at `/register`.
- Events calendar and archive at `/events`, with upcoming and past-event demo cards.
- People discovery at `/people`, with sample connection-request interactions.
- Brand metadata and responsive dark/emerald visual identity.

## Important: not ready for real student accounts yet

The authentication screens are currently presentation-only. They do not create accounts, authenticate passwords, issue sessions, verify email addresses, or recover accounts. Demo event records and people profiles are fictional/illustrative; image URLs are visual placeholders, not proof that the pictured people attended the named events. Connection requests currently change only local browser state.

Before public launch, complete these items:

1. **Authentication:** choose and configure a managed authentication provider; enable email verification, secure sessions, password reset, rate limiting and account suspension.
2. **Database:** configure production PostgreSQL, run migrations, seed verified schools and connect event, club, profile and connection records to the database.
3. **Verification:** implement school registration and verification, patron approval, and verification of club presidents and partner organisations.
4. **Student safeguarding:** use minimal public profile fields, consent-based discovery, report/block tools, moderation, school-approved adult contact channels and no unrestricted private student-to-adult messaging.
5. **Events:** replace demo cards with confirmed event details, organisers, dates, registration rules and photographs that the school/organiser has permission to publish.
6. **Governance:** enforce role permissions on the server, Founder/Deputy joint approval for committee appointments, Founder final approval for major platform decisions and audit logs.
7. **Production checks:** configure secrets in Vercel, test all routes and mobile layouts, check accessibility, set up backups and error monitoring, and connect the production domain.

Do not announce the site as a fully operational student network until these controls and real data are in place.
