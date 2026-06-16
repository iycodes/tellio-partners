# Partner API Request And Response Types

This file documents the request and response shapes for the Tellio-owned partner APIs under `/api/partners/`.

## Auth

Partner-facing endpoints require a partner token:

```http
Authorization: Bearer <partnerAccessToken>
```

Centralized auth in `hooks.server` uses URL prefixes:

- `/api/partners/public/*`: no auth.
- `/api/partners/admin/*`: admin auth.
- `/api/partners/super-admin/*`: super-admin auth.
- `/api/partners/me` and `/api/partners/dashboard/*`: partner auth.

All JSON responses use the route-level wrapper shown below, for example `{ partner }`, `{ businesses, page, limit }`, or `{ ok: true }`.

## Shared Types

Money values in partner APIs are integer minor currency units. For NGN, `100000` means
₦1,000.00. This applies to `amount`, `amount_paid`, `commission_amount`, summary
commission totals, payout totals, and activity amounts.

```ts
type PartnerStatus = 'active' | 'paused' | 'disabled';
type ReferralCodeStatus = 'active' | 'disabled';
type AttributionStatus = 'active' | 'removed';
type CommissionStatus = 'pending' | 'payable' | 'paid' | 'void';
type PayoutStatus = 'pending' | 'paid' | 'void';
type ReferralLeadStatus = 'new' | 'contacted' | 'converted' | 'closed';

type SafePartner = {
	id: string;
	name: string;
	email: string;
	phone: string | null;
	status: PartnerStatus;
	defaultCommissionPercent: number;
	created_at?: string;
	updated_at?: string;
};

type PartnerReferralCode = {
	id: string;
	partner_id: string;
	code: string;
	label: string | null;
	status: ReferralCodeStatus;
	created_at: string;
	updated_at: string;
};

type PartnerBusiness = {
	attribution_id: string;
	client_id: string;
	client_name: string;
	client_email: string | null;
	client_phone: string | null;
	client_category: string;
	client_created_at: string | null;
	trial_start: string | null;
	trial_end: string | null;
	plan: string;
	subscription_status: string | null;
	current_period_start: string | null;
	current_period_end: string | null;
	first_paid_at: string | null;
	review_count: number;
	commission_status: string;
	commission_amount: number;
	commission_percent_snapshot: string;
	attribution_status: AttributionStatus;
	attributed_at: string;
	referral_code: string | null;
};

type PartnerCommission = {
	id: string;
	partner_id: string;
	client_id: string;
	client_name: string | null;
	provider: string;
	payment_reference: string;
	plan_id: string | null;
	amount_paid: number;
	currency: string;
	commission_percent: string;
	commission_amount: number;
	status: CommissionStatus;
	available_at: string | null;
	paid_at: string | null;
	created_at: string;
};

type PartnerActivity = {
	type: string;
	title: string;
	description: string | null;
	created_at: string;
	amount: number | null;
	status: string | null;
	client_id: string | null;
};

type PartnerPayout = {
	id: string;
	partner_id: string;
	partner_name: string | null;
	amount: number;
	currency: string;
	status: PayoutStatus;
	notes: string | null;
	paid_at: string | null;
	created_at: string;
};

type PartnerReferralLead = {
	id: string;
	partner_id: string;
	partner_name: string | null;
	business_name: string;
	contact_name: string | null;
	email: string | null;
	phone: string | null;
	category: string | null;
	note: string | null;
	status: ReferralLeadStatus;
	created_at: string;
	updated_at: string;
};
```

## Partner Endpoints

### `GET /api/partners/me`

Response:

```ts
type PartnerMeResponse = {
	partner: SafePartner;
};
```

### `PATCH /api/partners/me`

Request:

```ts
type UpdatePartnerProfileRequest = {
	name?: string;
	phone?: string | null;
};
```

Response:

```ts
type UpdatePartnerProfileResponse = {
	partner: SafePartner;
};
```

### `GET /api/partners/dashboard/summary`

Response:

```ts
type PartnerSummaryResponse = {
	summary: {
		totalReferrals: number;
		trialBusinesses: number;
		payingBusinesses: number;
		freeBusinesses: number;
		conversionRate: number;
		totalCommissionEarned: number;
		pendingCommission: number;
		payableCommission: number;
		paidCommission: number;
		recentActivity: PartnerActivity[];
	};
};
```

### `GET /api/partners/dashboard/businesses`

Query:

```ts
type PartnerBusinessesQuery = {
	page?: string;
	limit?: string;
	status?: 'all' | 'trial' | 'paid' | 'free' | 'cancelled' | 'canceled';
	search?: string;
};
```

Response:

```ts
type PartnerBusinessesResponse = {
	businesses: PartnerBusiness[];
	page: number;
	limit: number;
};
```

### `GET /api/partners/dashboard/businesses/[clientId]`

Query:

```ts
type PartnerBusinessDetailQuery = {
	commissionLimit?: string;
};
```

Response:

```ts
type PartnerBusinessDetailResponse = {
	business: PartnerBusiness;
	commissions: PartnerCommission[];
};
```

### `GET /api/partners/dashboard/commissions`

Query:

```ts
type PartnerCommissionsQuery = {
	page?: string;
	limit?: string;
	status?: 'all' | CommissionStatus;
	from?: string;
	to?: string;
};
```

Response:

```ts
type PartnerCommissionsResponse = {
	commissions: PartnerCommission[];
	page: number;
	limit: number;
};
```

### `GET /api/partners/dashboard/referral-codes`

Response:

```ts
type PartnerReferralCodesResponse = {
	referralCodes: PartnerReferralCode[];
};
```

### `POST /api/partners/dashboard/referral-leads`

Request:

```ts
type CreateReferralLeadRequest = {
	businessName: string;
	contactName?: string | null;
	email?: string | null;
	phone?: string | null;
	category?: string | null;
	note?: string | null;
};
```

Response:

```ts
type CreateReferralLeadResponse = {
	lead: {
		id: string;
	};
};
```

### `GET /api/partners/dashboard/payouts`

Query:

```ts
type PartnerPayoutsQuery = {
	page?: string;
	limit?: string;
	status?: 'all' | PayoutStatus;
};
```

Response:

```ts
type PartnerPayoutsResponse = {
	payouts: PartnerPayout[];
	page: number;
	limit: number;
};
```

## Public Partner Endpoints

### `GET /api/partners/public/referral-codes/[code]`

Response when invalid:

```ts
type InvalidReferralCodeResponse = {
	valid: false;
};
```

Response when valid:

```ts
type ValidReferralCodeResponse = {
	valid: true;
	referralCode: {
		id: string;
		code: string;
		label: string | null;
		partnerId: string;
		partnerName: string;
	};
};
```

## Admin Endpoints

### `GET /api/partners/admin`

Response:

```ts
type AdminPartnersResponse = {
	partners: SafePartner[];
};
```

### `POST /api/partners/super-admin`

Request:

```ts
type CreatePartnerRequest = {
	name: string;
	email: string;
	password?: string;
	phone?: string | null;
	status?: PartnerStatus;
	defaultCommissionPercent?: number;
};
```

Response:

```ts
type CreatePartnerResponse = {
	partner: SafePartner;
};
```

### `GET /api/partners/admin/[partnerId]`

Response:

```ts
type AdminPartnerDetailResponse = {
	partner: SafePartner;
	summary: {
		total_referrals: number;
		trial_businesses: number;
		paying_businesses: number;
		free_businesses: number;
		total_commission_earned: number;
		pending_commission: number;
		payable_commission: number;
		paid_commission: number;
	};
	referralCodes: PartnerReferralCode[];
	businesses: PartnerBusiness[];
	commissions: PartnerCommission[];
};
```

### `PATCH /api/partners/super-admin/[partnerId]`

Request:

```ts
type UpdatePartnerRequest = {
	name?: string;
	email?: string;
	password?: string;
	phone?: string | null;
	status?: PartnerStatus;
	defaultCommissionPercent?: number;
};
```

Response:

```ts
type UpdatePartnerResponse = {
	partner: SafePartner;
};
```

### `POST /api/partners/super-admin/[partnerId]/referral-codes`

Request:

```ts
type CreatePartnerReferralCodeRequest = {
	code: string;
	label?: string | null;
	status?: ReferralCodeStatus;
};
```

Response:

```ts
type CreatePartnerReferralCodeResponse = {
	referralCode: PartnerReferralCode;
};
```

### `POST /api/partners/super-admin/assign-client`

Request:

```ts
type AssignClientToPartnerRequest = {
	partnerId: string;
	clientId: string;
	referralCodeId?: string | null;
	commissionPercent?: number;
};
```

If `referralCodeId` is passed, it must belong to `partnerId` and be active.
`commissionPercent` must be between 0 and 100.

Response:

```ts
type AssignClientToPartnerResponse = {
	ok: true;
};
```

### `DELETE /api/partners/super-admin/attributions/[clientId]`

Response:

```ts
type RemoveClientPartnerAttributionResponse = {
	removed: true;
};
```

### `PATCH /api/partners/super-admin/commissions/[commissionId]`

Request:

```ts
type UpdateCommissionStatusRequest = {
	status: CommissionStatus;
};
```

Response:

```ts
type UpdateCommissionStatusResponse = {
	commission: PartnerCommission;
};
```

### `GET /api/partners/admin/payouts`

Query:

```ts
type AdminPayoutsQuery = {
	page?: string;
	limit?: string;
	partnerId?: string;
	status?: 'all' | PayoutStatus;
};
```

Response:

```ts
type AdminPayoutsResponse = {
	payouts: PartnerPayout[];
	page: number;
	limit: number;
};
```

### `POST /api/partners/super-admin/payouts`

Request:

```ts
type CreatePartnerPayoutRequest = {
	partnerId: string;
	amountMinor?: number;
	amount?: number;
	currency?: string | null;
	status?: PayoutStatus;
	notes?: string | null;
	commissionIds?: string[];
};
```

Response:

```ts
type CreatePartnerPayoutResponse = {
	payout: PartnerPayout;
};
```

`amountMinor` is preferred. `amount` is accepted for backward compatibility but must also
be an integer minor-unit amount. If `commissionIds` is passed, `status` must be `paid`;
matching non-void commission rows for that partner are then marked as `paid`.

### `GET /api/partners/admin/referral-leads`

Query:

```ts
type AdminReferralLeadsQuery = {
	page?: string;
	limit?: string;
	partnerId?: string;
	status?: 'all' | ReferralLeadStatus;
};
```

Response:

```ts
type AdminReferralLeadsResponse = {
	leads: PartnerReferralLead[];
	page: number;
	limit: number;
};
```

### `PATCH /api/partners/super-admin/referral-leads/[leadId]`

Request:

```ts
type UpdateReferralLeadStatusRequest = {
	status: ReferralLeadStatus;
};
```

Response:

```ts
type UpdateReferralLeadStatusResponse = {
	lead: PartnerReferralLead;
};
```

## Client Signup Referral Fields

Client signup endpoints can attach a newly registered business to a partner when one of these fields is present in the signup JSON body:

```ts
type SignupReferralFields = {
	ref?: string;
	referralCode?: string;
	referral_code?: string;
	partnerReferralCode?: string;
	partner_referral_code?: string;
};
```

Invalid or disabled referral codes do not block signup. They simply result in no partner attribution.
