export type PartnerStatus = 'active' | 'paused' | 'disabled';
export type ReferralCodeStatus = 'active' | 'disabled';
export type AttributionStatus = 'active' | 'removed';
export type CommissionStatus = 'pending' | 'payable' | 'paid' | 'void';
export type PayoutStatus = 'pending' | 'paid' | 'void';
export type ReferralLeadStatus = 'new' | 'contacted' | 'converted' | 'closed';

export type SafePartner = {
	id: string;
	name: string;
	email: string;
	phone: string | null;
	status: PartnerStatus;
	defaultCommissionPercent: number;
	created_at?: string;
	updated_at?: string;
};

export type PartnerReferralCode = {
	id: string;
	partner_id: string;
	code: string;
	label: string | null;
	status: ReferralCodeStatus;
	created_at: string;
	updated_at: string;
};

export type PartnerBusiness = {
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

export type PartnerCommission = {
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

export type PartnerActivity = {
	type: string;
	title: string;
	description: string | null;
	created_at: string;
	amount: number | null;
	status: string | null;
	client_id: string | null;
};

export type PartnerPayout = {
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

export type PartnerSummary = {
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

export type DashboardData = {
	partner: SafePartner;
	summary: PartnerSummary;
	referralCodes: PartnerReferralCode[];
};
