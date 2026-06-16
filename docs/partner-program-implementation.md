# Tellio Partner Program Implementation

## Goal

Tellio will have partners who introduce businesses to the platform. A partner should be credited for businesses they bring in, including businesses that start on a free trial. Commission should only be created when the referred business makes a successful paid subscription payment.

This first version should stay simple. It should track attribution, show basic partner performance, and create commission records from successful payments. It should not automate bank payouts yet.

The partner dashboard will be a separate application, similar to the Tellio menu application. It should not share cookies with the dashboard app. It should use Tellio SSO through a backend code-exchange flow.

## Simple V1 Scope

V1 should support:

- Creating partner accounts internally.
- Giving each partner a referral code/link.
- Attaching a referred business to a partner at signup.
- Preserving partner attribution while the business is on trial/free access.
- Creating commission records only after confirmed paid subscription payments.
- Giving partners a small dashboard to see referred businesses and earnings.
- Giving Tellio admins a simple way to manage partners and mark commissions as paid.
- Supporting partner-dashboard authentication through Tellio SSO.

V1 should not support:

- Automated payout transfers.
- Complex commission tiers.
- Multi-level referrals.
- Partner self-signup.
- Multiple partners sharing one business.
- Per-feature partner permissions.
- Shared-domain cookies between the partner app and dashboard app.

## Separate Partner App Architecture

The partner dashboard should be implemented as a separate application.

Example production host:

```text
partners.tellio.review
```

Example local development host:

```text
http://localhost:5175
```

The partner app should own its own UI, routes, session cookies, and server endpoints. It should call the Tellio dashboard backend for SSO token exchange and partner data APIs.

The partner app must not:

- Read Tellio dashboard cookies directly.
- Depend on shared `.tellio.review` auth cookies.
- Receive access or refresh tokens through URL query params.
- Treat a partner as a client account.

The partner app should:

- Redirect unauthenticated users to Tellio SSO.
- Exchange the returned one-time code from its backend.
- Store partner-app cookies as host-only cookies.
- Use its own backend to call Tellio APIs with the SSO access token.

## SSO Auth Contract

The partner app should use the same SSO pattern as the existing menu app:

1. Partner app redirects browser to Tellio dashboard `/sso/authorize`.
2. Tellio validates the logged-in partner identity.
3. Tellio creates a one-time auth code.
4. Tellio redirects back to the partner app callback URL.
5. Partner app backend exchanges the code for access and refresh tokens.
6. Partner app stores those tokens in its own host-only cookies.
7. Partner app refreshes tokens through Tellio when needed.

### Important Current-Code Note

The current Tellio SSO implementation was originally built for the menu app and currently supports only:

```ts
client = 'menu'
```

The partner implementation must extend SSO to support:

```ts
client = 'partner'
```

It must also support a partner identity, not only a client identity.

The current SSO code stores `client_id` in `sso_auth_codes` and signs tokens with a client payload. That is correct for the menu app, but not enough for the partner app. For the partner app, Tellio should extend the SSO auth code/token subject model.

Recommended simple change:

- Add `subject_type text not null default 'client'`.
- Add `subject_id text not null`.
- Keep existing `client_id` temporarily for menu compatibility if needed.
- For menu SSO, use `subject_type = 'client'`.
- For partner SSO, use `subject_type = 'partner'`.

Partner SSO tokens should identify:

```json
{
  "subjectType": "partner",
  "partnerId": "..."
}
```

The partner app should not receive or depend on `clientId`.

### Tellio SSO Environment

Tellio dashboard needs the partner callback URL in:

```text
SSO_ALLOWED_RETURN_URLS
```

Example:

```text
SSO_ALLOWED_RETURN_URLS=https://menu.tellio.review/auth/callback,https://partners.tellio.review/auth/callback,http://localhost:5174/auth/callback,http://localhost:5175/auth/callback
```

The current code normalizes return URLs by removing query/hash and trailing slash, so the callback URL must match by origin + pathname.

Do not put custom query params inside `return_to`. Use `state` instead.

### Tellio SSO Client Names

Supported SSO clients should include:

```ts
menu
partner
```

Tellio-side service update:

```ts
const SUPPORTED_SSO_CLIENTS = new Set(['menu', 'partner']);
```

For stronger validation later, use a config-backed map:

```ts
const SSO_CLIENTS = {
  menu: { subjectType: 'client' },
  partner: { subjectType: 'partner' }
};
```

### Partner App Login Flow

When an unauthenticated partner opens the partner app:

1. Show the partner app's own branded login page at `/login`.
2. Submit credentials to the partner app backend.
3. The partner app backend sends the credentials to Tellio's partner auth endpoint.
4. Tellio validates the partner account and returns partner SSO tokens, or returns a one-time SSO code that the partner app backend exchanges.
5. The partner app stores its own host-only session cookies.
6. Redirect the partner to the partner dashboard.

The partner app owns the visible login UI. Tellio owns password verification, partner status checks, token issuing, and partner data APIs. The partner app must not validate passwords directly against the Tellio database.

Redirect-based SSO is still supported when needed. In that flow, the partner app generates a random `state`, saves it in a short-lived httpOnly partner-app cookie, then redirects to:

```text
https://dashboard.tellio.review/sso/authorize?client=partner&return_to=https%3A%2F%2Fpartners.tellio.review%2Fauth%2Fcallback&state=<state>
```

Local example:

```text
https://dashboard.tellio.review/sso/authorize?client=partner&return_to=http%3A%2F%2Flocalhost%3A5175%2Fauth%2Fcallback&state=<state>
```

### Partner App Callback Flow

Partner app route:

```text
GET /auth/callback
```

Steps:

1. Read `code` and `state` from query params.
2. Verify `state` against the saved partner-app state cookie.
3. POST from the partner app backend to Tellio:

```text
POST https://dashboard.tellio.review/api/auth/sso/exchange
```

Request body:

```json
{
  "code": "<one-time-code>",
  "client": "partner",
  "redirect_uri": "https://partners.tellio.review/auth/callback"
}
```

Expected response for partner SSO:

```json
{
  "accessToken": "...",
  "refreshToken": "...",
  "subjectType": "partner",
  "partnerId": "...",
  "tokenType": "Bearer"
}
```

The current menu response returns `clientId`; partner SSO should be updated to return `partnerId` or a generic `subject`.

Recommended generic response:

```json
{
  "accessToken": "...",
  "refreshToken": "...",
  "subject": {
    "type": "partner",
    "id": "..."
  },
  "tokenType": "Bearer"
}
```

After successful exchange:

1. Set partner-app host-only cookies.
2. Clear the state cookie.
3. Redirect to the partner app dashboard.

### Partner App Cookie Rules

Suggested cookie names:

- `partnerAccessToken`
- `partnerRefreshToken`
- `partnerSsoState`

Cookie flags:

- `httpOnly: true`
- `secure: true` in production
- `sameSite: 'lax'`
- `path: '/'`
- no `domain` attribute

The cookies must be host-only for `partners.tellio.review`.

### Partner App Refresh Flow

When the partner app access token expires:

```text
POST https://dashboard.tellio.review/api/auth/sso/refresh
```

Request body:

```json
{
  "refreshToken": "<partnerRefreshToken>",
  "client": "partner"
}
```

Success response:

```json
{
  "accessToken": "...",
  "refreshToken": "...",
  "tokenType": "Bearer"
}
```

If refresh fails:

1. Clear `partnerAccessToken`.
2. Clear `partnerRefreshToken`.
3. Restart the SSO authorize flow.

### Partner API Authorization

The partner app should call Tellio partner APIs from its backend with:

```text
Authorization: Bearer <partnerAccessToken>
```

Tellio partner APIs must validate:

- Token is valid.
- Token subject type is `partner`.
- Partner exists.
- Partner status is `active`.

Partner APIs must not accept client-subject tokens.

### Partner SSO Sequence

```mermaid
sequenceDiagram
    participant U as Partner User
    participant P as partners.tellio.review
    participant T as dashboard.tellio.review

    U->>P: Open partner dashboard
    P->>P: No valid partner local session
    P->>P: Create state cookie
    P->>U: Redirect to Tellio /sso/authorize
    U->>T: GET /sso/authorize?client=partner&return_to=...&state=...
    T->>T: Check partner login/session
    alt Partner not logged in
        T->>U: Redirect to partner-capable login
        U->>T: Login
    end
    T->>T: Create one-time SSO code for subject_type=partner
    T->>U: 303 to partner callback with code,state
    U->>P: GET /auth/callback?code=...&state=...
    P->>P: Verify state
    P->>T: POST /api/auth/sso/exchange
    T->>P: accessToken + refreshToken + partner subject
    P->>U: Set host-only partner cookies
    P->>U: Redirect to partner dashboard
```

### Tellio-Side Partner Login

Because partners are not client accounts, Tellio needs partner-specific auth endpoints before the partner app can authenticate users.

Recommended V1:

- Admin creates partner account.
- Partner logs in from the partner app's own `/login` screen.
- The partner app backend calls Tellio's partner auth endpoint to validate credentials.
- Tellio returns partner access/refresh tokens, or a one-time partner SSO code that the partner app backend exchanges.
- The partner app stores its own host-only cookies and never depends on Tellio dashboard cookies.

Tellio-side auth routes:

```text
/api/auth/partner/login
/api/auth/partner/refresh
```

Avoid putting the visible partner login page inside the main Tellio dashboard app. The main app should act as the auth/API authority, while the partner app controls the partner-facing login, loading, and error experience.

### Tellio-Side Changes Required Before Partner App Work

Before another dev builds the external partner app, Tellio should expose/confirm:

1. `client=partner` is supported by `/sso/authorize`.
2. Partner callback URLs are present in `SSO_ALLOWED_RETURN_URLS`.
3. SSO auth codes can store a partner subject.
4. SSO exchange returns partner subject information.
5. SSO refresh supports partner tokens.
6. Partner APIs accept partner bearer tokens.
7. Partner tokens cannot access client dashboard APIs.

Until those are done, the partner app can copy the menu app SSO structure, but it will not fully authenticate partners correctly.

## Core Rule

Partner commission is based on successful payment events, not on the client plan alone.

This matters because a business can be:

- On trial.
- Using Tellio for free.
- Manually granted premium access.
- Temporarily comped by Tellio.
- Upgraded or downgraded by admin.

None of those should automatically create commission. Commission should be created only when Tellio receives a confirmed paid subscription event from Paystack.

## Data Model

### `partners`

Stores partner profile and default commission settings.

Suggested fields:

- `id uuid primary key`
- `name text not null`
- `email text not null unique`
- `phone text`
- `status text not null default 'active'`
- `default_commission_percent numeric(5,2) not null default 20.00`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

Allowed statuses:

- `active`
- `paused`
- `disabled`

### `partner_referral_codes`

Stores referral codes used in signup links.

Suggested fields:

- `id uuid primary key`
- `partner_id uuid not null references partners(id)`
- `code text not null unique`
- `label text`
- `status text not null default 'active'`
- `created_at timestamptz not null default now()`

Example link:

```text
https://dashboard.tellio.review/signup?ref=fanoro
```

### `client_partner_attributions`

Stores the relationship between a business and the partner who brought them.

Suggested fields:

- `id uuid primary key`
- `client_id text not null references clients(id) on delete cascade`
- `partner_id uuid not null references partners(id)`
- `referral_code_id uuid references partner_referral_codes(id)`
- `commission_percent_snapshot numeric(5,2) not null`
- `status text not null default 'active'`
- `attributed_at timestamptz not null default now()`
- `created_at timestamptz not null default now()`

Constraints:

- `unique(client_id)`

One business should have only one partner attribution in V1.

Allowed statuses:

- `active`
- `removed`

### `partner_commission_events`

Stores commission earned from actual paid subscription events.

Suggested fields:

- `id uuid primary key`
- `partner_id uuid not null references partners(id)`
- `client_id text not null references clients(id) on delete cascade`
- `client_subscription_id uuid references client_subscriptions(id)`
- `provider text not null default 'paystack'`
- `payment_reference text not null`
- `plan_id text`
- `amount_paid integer not null`
- `currency text not null default 'NGN'`
- `commission_percent numeric(5,2) not null`
- `commission_amount integer not null`
- `status text not null default 'pending'`
- `available_at timestamptz`
- `paid_at timestamptz`
- `created_at timestamptz not null default now()`

Constraints:

- `unique(provider, payment_reference, partner_id)`

This makes commission generation safe if Paystack retries webhooks.

Allowed statuses:

- `pending`
- `payable`
- `paid`
- `void`

### `partner_payouts`

Keep this simple for V1. It can be used when Tellio manually pays a partner.

Suggested fields:

- `id uuid primary key`
- `partner_id uuid not null references partners(id)`
- `amount integer not null`
- `currency text not null default 'NGN'`
- `status text not null default 'paid'`
- `notes text`
- `paid_at timestamptz not null default now()`
- `created_at timestamptz not null default now()`

In V1, an admin can mark commission rows as `paid` and optionally create a payout record.

## Signup Flow

When a business signs up:

1. Read `ref` from the signup URL.
2. If `ref` is present, look up `partner_referral_codes.code`.
3. If the code is active, continue normal signup.
4. After creating the client, create `client_partner_attributions`.
5. Store `commission_percent_snapshot` from the partner's current default commission.
6. If no valid `ref` exists, signup continues normally with no partner attribution.

Important:

- Invalid referral codes should not block signup.
- The attribution should be created once and not overwritten automatically.
- Admins can manually assign or remove attribution later.

## Trial and Free Usage Logic

If a referred business starts with a trial or free access:

- Keep the partner attribution.
- Show the business in the partner dashboard as `Trial` or `Free`.
- Do not create commission yet.

When the business later pays:

- Use the existing attribution to calculate commission.
- Create a `partner_commission_events` row.

This lets partners see progress without Tellio owing money before revenue is received.

## Payment Flow

The commission hook should run from server-side payment confirmation, ideally inside the Paystack webhook handling path.

After a successful subscription payment:

1. Resolve the `client_id`.
2. Resolve the successful payment reference.
3. Resolve the paid amount, currency, subscription row, and plan.
4. Check `client_partner_attributions` for that client.
5. If no active attribution exists, do nothing.
6. Calculate:

```text
commission_amount = floor(amount_paid * commission_percent_snapshot / 100)
```

7. Insert into `partner_commission_events`.
8. Use `ON CONFLICT (provider, payment_reference, partner_id) DO NOTHING`.

Recommended default:

- New commission rows start as `pending`.
- `available_at` can be `now() + interval '7 days'`.
- A small admin action can later mark eligible rows as `payable` or `paid`.

For V1, this can also be simplified:

- Create rows as `payable` immediately.
- Admin manually marks them as `paid`.

## Where To Hook In Current Codebase

The current subscription implementation already has:

- `client_subscriptions`
- Paystack initiate/verify routes
- Paystack webhook route
- DB-driven plan model
- client trial fields

The partner commission service should be called after successful subscription updates in:

- Paystack webhook `charge.success`
- Paystack webhook `invoice.success`
- Any verified first-payment path that reliably confirms successful payment

The webhook path is preferred because it is server-to-server and handles recurring subscription renewals.

## Partner Dashboard

Create a partner-only mini dashboard.

Suggested routes:

```text
/partner
/partner/businesses
/partner/commissions
```

### `/partner`

Overview cards:

- Total businesses referred.
- Businesses currently on trial/free.
- Paid businesses.
- Total commission earned.
- Pending commission.
- Paid commission.

### `/partner/businesses`

Table/list:

- Business name.
- Signup date.
- Current plan.
- Trial end date.
- Status: `Trial`, `Free`, `Paid`, `Canceled`.
- First paid date, if available.

### `/partner/commissions`

Table/list:

- Business name.
- Payment date.
- Plan.
- Amount paid.
- Commission percent.
- Commission amount.
- Status: `pending`, `payable`, `paid`, `void`.

## Partner Auth

Simple V1 options:

1. Add partner login with email/password.
2. Or let admins create partner accounts and send temporary login credentials.

Recommended V1:

- Use a separate `partners` auth flow, not client auth.
- Partner users should only see their own referred businesses and commission records.
- They should not access client dashboard routes.

## Admin Requirements

Tellio admin should be able to:

- Create partner.
- Pause/disable partner.
- Create referral code.
- View businesses referred by a partner.
- Manually assign a business to a partner.
- Remove attribution if it was wrong.
- View commission rows.
- Mark commission rows as paid.

Admin should not need payout automation in V1.

## API Endpoints

V1 Tellio-owned partner APIs live under:

```text
/api/partners/
```

Partner-facing endpoints require a partner SSO bearer token. Dashboard data routes sit under `/dashboard` so centralized auth can treat them as partner-only:

Partner dashboard:

- `GET /api/partners/me`
- `PATCH /api/partners/me`
- `GET /api/partners/dashboard/summary`
- `GET /api/partners/dashboard/businesses`
- `GET /api/partners/dashboard/businesses/[clientId]`
- `GET /api/partners/dashboard/commissions`
- `GET /api/partners/dashboard/referral-codes`
- `GET /api/partners/dashboard/payouts`
- `POST /api/partners/dashboard/referral-leads`

Public signup helper:

- `GET /api/partners/public/referral-codes/[code]`

The signup helper can be used to show "Referred by [Partner Name]" if we want, but it is optional.

Admin read endpoints require an admin bearer token or dashboard admin session:

Admin:

- `GET /api/partners/admin`
- `GET /api/partners/admin/[partnerId]`
- `GET /api/partners/admin/payouts`
- `GET /api/partners/admin/referral-leads`

Super-admin mutation endpoints require a super-admin bearer token or dashboard super-admin session:

- `POST /api/partners/super-admin`
- `PATCH /api/partners/super-admin/[partnerId]`
- `POST /api/partners/super-admin/[partnerId]/referral-codes`
- `POST /api/partners/super-admin/assign-client`
- `DELETE /api/partners/super-admin/attributions/[clientId]`
- `PATCH /api/partners/super-admin/commissions/[commissionId]`
- `POST /api/partners/super-admin/payouts`
- `PATCH /api/partners/super-admin/referral-leads/[leadId]`

Common query params:

- `page`
- `limit`
- `status`
- `search`
- `from`
- `to`

## Commission Service

Create one service function:

```ts
createPartnerCommissionForPayment({
	clientId,
	subscriptionId,
	provider,
	paymentReference,
	planId,
	amountPaid,
	currency
})
```

This function should:

1. Look up active client attribution.
2. Return early if none exists.
3. Calculate commission.
4. Insert commission event idempotently.
5. Return the created row or `null`.

This keeps partner logic out of Paystack route handlers.

Current implementation:

- Signup accepts referral values from `ref`, `referralCode`, `referral_code`, `partnerReferralCode`, or `partner_referral_code`.
- Valid active referral codes create `client_partner_attributions` after client creation.
- Invalid referral codes do not block signup.
- Successful Paystack subscription payment paths call the partner commission service.
- Commission creation is idempotent through `unique(provider, payment_reference, partner_id)`.
- Commission failures are logged and do not fail the payment/subscription flow.

## Edge Cases

### Duplicate Webhooks

Handled by:

```text
unique(provider, payment_reference, partner_id)
```

### Partner Disabled After Referral

For V1:

- Existing attributed clients can still generate commission unless attribution is removed.
- New signups should not accept disabled partner codes.

### Client Changes Plan

Commission is based on the actual amount paid for each successful payment.

### Client Cancels

No new commission is created after cancellation because no new successful payment occurs.

### Refunds

V1 can handle refunds manually:

- Admin marks commission event as `void`.

Later, we can automate this from provider refund webhooks.

## Implementation Order

1. Add partner tables migration. Done.
2. Add partner repository/service functions. Done.
3. Add referral code capture during client signup. Done.
4. Add commission creation service. Done.
5. Call commission service from successful Paystack webhook paths. Done.
6. Add basic partner dashboard APIs. Done.
7. Add payout and referral-lead admin APIs. Done.
8. Add simple partner dashboard UI.
9. Add admin partner management screens.

## V1 Success Criteria

The first version is complete when:

- A partner can have a referral link.
- A business can sign up with that referral link.
- The business remains connected to the partner during trial/free use.
- A successful payment creates exactly one commission event.
- The partner can see referred businesses and commission totals.
- Tellio admin can mark commissions as paid.
