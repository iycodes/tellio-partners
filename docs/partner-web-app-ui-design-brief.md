# Tellio Partners Web App UI Design Brief

Last reviewed: 2026-06-09

This document translates the Tellio partner program into a screen-by-screen UI brief for the designer. The partner web app is a separate application for people who introduce businesses to Tellio and earn commission when those businesses become paying subscribers.

The app should feel trustworthy, premium, and quietly rewarding. It should not look like a generic affiliate dashboard. Partners should immediately understand: who they brought in, what stage each business is in, how much they have earned, what is pending, and what they can do next.

## Global Visual Direction

### Personality

- Professional, clear, and premium.
- Warm enough to feel like a partnership portal, not a cold finance tool.
- Confident and simple, with a strong sense of progress.
- More relationship and earnings focused than the main Tellio dashboard.
- Every screen should make the partner feel informed, respected, and in control.

### Layout Language

- Use spacious full-width sections with constrained inner content.
- Avoid nested cards. Use cards for metrics, referral items, business rows, payout summaries, modals, and focused tools.
- Create a clean workspace rhythm: overview first, then actionable lists.
- Desktop should feel like a polished business command center.
- Mobile should feel like a compact earnings and referral tracker.
- Use soft layered surfaces: Tellio off-white, white panels, pale green success surfaces, graphite text, and restrained amber/blue accents.
- Keep dense data readable with strong alignment, clear labels, and consistent spacing.

### Color Direction

- Tellio accent: `#169c23`.
- Use green for growth, successful referrals, paid commissions, and primary actions.
- Use amber for pending commission, trial periods, and waiting states.
- Use muted blue or slate for informational states.
- Use coral/red only for blocked, rejected, or disabled states.
- Suggested tones:
  - Primary green: `#169c23`
  - Deep green: `#0f6f1a`
  - Pale green surface: `#edf9ef`
  - Mint tint: `#dff7e5`
  - Tellio background: `#f6f8f6`
  - Warm white: `#fbfbf7`
  - Surface: `#ffffff`
  - Graphite text: `#20251f`
  - Muted text: `#6f776c`
  - Soft line: `#e3e8df`
  - Pending amber: `#f4b740`
  - Info blue-gray: `#5f7f9c`
  - Warning coral: `#f06449`

### Typography

- Use the same family direction as Tellio: Sora for confident headings and Manrope for interface text.
- Page titles should be sharp and calm, not huge.
- Earnings figures can be larger and expressive.
- Business names should be easy to scan.
- Status text should be compact and legible.
- Avoid tiny low-contrast finance text. Commission and payout states must be easy to understand.

### Motion / Interaction Feel

- Hover states should feel precise: slight lift, soft border tint, subtle background shift.
- Copy-link actions should give instant confirmation.
- Progress cards should animate gently when changing states.
- Payout and commission status changes should feel deliberate and clear.
- Modals should use the existing responsive modal behavior where possible.
- On mobile, filters and referral tools should use bottom sheets.

## App Shell / Navigation

### Main Navigation

Recommended nav items:

- `Overview`
- `Referrals`
- `Businesses`
- `Earnings`
- `Resources`
- `Settings`

Navigation style:

- Keep the nav compact and refined.
- On desktop, use a left sidebar or slim top navigation depending on the partner app layout direction.
- On mobile, use a bottom navigation or compact top menu.
- The selected route should be clear with a green accent, not a heavy filled block.

### Header

Header should include:

- Partner name or company name.
- Small status chip: Active, Paused, Disabled.
- Referral link quick action.
- Optional profile/avatar initials.
- Help/contact action.

The header should make it clear this is a partner portal, not the client dashboard.

## Screen 1: Partner Overview

### Purpose

This is the home screen. It should answer four questions immediately:

- How many businesses have I referred?
- How many are active or paying?
- How much have I earned?
- What should I follow up on?

### Page Structure

Top section:

- Left: title `Partner Overview`.
- Supporting copy: short and direct, e.g. `Track referred businesses, commission progress, and next steps.`
- Right: primary action cluster:
  - `Copy referral link`
  - `Invite business`

Hero earnings band:

- A wide premium summary area with:
  - Total earned
  - Pending commission
  - Paid commission
  - Next expected payout
- The total earned figure should feel prominent but not flashy.
- Use green for earned/paid, amber for pending.

Referral performance metrics:

- Four cards in a grid:
  - Total referrals
  - Trial businesses
  - Paying businesses
  - Conversion rate
- Each card should include:
  - Large number
  - Label
  - Tiny helper line
  - Status/trend indicator where useful

Partner insight strip:

- A narrow full-width insight band below metrics.
- Example content:
  - `3 trial businesses are close to ending their trial.`
  - `2 referred businesses became paid subscribers this month.`
  - `Your best-performing referral category is restaurants.`
- Include a small Tellio mark or assistant sparkle, but keep it subtle.

Main workspace:

- Left/main: recent referred businesses.
- Right sidebar: referral link card, commission summary, and next actions.
- On mobile, sidebar sections stack below recent activity.

### Recent Activity

Show a clean activity timeline:

- Business signed up.
- Business started trial.
- Business became paid.
- Commission created.
- Commission marked paid.

Each item should include:

- Icon
- Business name
- Event description
- Date/time
- Amount where relevant
- Status chip

## Screen 2: Referral Link / Invite Business

### Purpose

Make it easy for a partner to share their link or invite a business directly.

### Page / Modal Structure

Referral link card:

- Large clean link field.
- `Copy link` button.
- QR code preview.
- `Download QR` action.
- Share actions:
  - WhatsApp
  - Email
  - Copy message

Suggested message panel:

- Prewritten short message partners can send.
- Editable text area.
- Variables:
  - Partner name
  - Tellio link
  - Business name, when available

Invite business form:

- Business name
- Contact person
- Email
- Phone
- Business category
- Optional note
- Submit/invite action

### Visual Detail

- This screen should feel highly usable and rewarding.
- The referral link should be treated like a premium asset.
- QR code should sit in a clean white frame with enough breathing room.
- Copy success should feel immediate: small toast or button state change.

## Screen 3: Referred Businesses

### Purpose

Show all businesses attributed to the partner and their current progress.

### Page Structure

Header:

- Title: `Referred Businesses`
- Search bar.
- Filter actions.
- Optional `Invite business` button.

Summary tabs:

- All
- Trial
- Paying
- Inactive
- Needs follow-up

Business list:

- Use a refined table-card hybrid.
- Each row/card should include:
  - Business logo or initials
  - Business name
  - Category
  - Signup date
  - Trial status
  - Current plan
  - Payment status
  - Commission status
  - Last activity
  - Quick action button

Status chips:

- Trial
- Active paid
- Expired trial
- Payment pending
- Commission pending
- Commission paid
- Not commissionable yet

### Visual Detail

- Business rows should feel like progress cards, not just database rows.
- Use a thin progress indicator for the journey:
  - Referred
  - Trial
  - Paid
  - Commission
- Keep the money-related status visible but not overwhelming.

### Empty State

If no businesses exist:

- Title: `No referred businesses yet`
- Copy: `Share your referral link or invite a business to start tracking progress here.`
- Actions:
  - `Copy referral link`
  - `Invite business`

If filters return nothing:

- Title: `No businesses match this view`
- Action: clear filters.

## Screen 4: Business Detail

### Purpose

Show one referred business and its full referral/commission journey.

### Page Structure

Header profile band:

- Back button.
- Business logo/initials.
- Business name.
- Category.
- Current status chip.
- Primary actions:
  - `Copy referral link`
  - `Add note`
  - `Contact Tellio support`

Journey timeline:

- Referred
- Signed up
- Trial started
- Trial ended
- Paid subscription started
- Commission created
- Commission paid

Each timeline step should show:

- Date
- Status
- Related amount where relevant
- Short explanation

Business summary cards:

- Plan
- Trial status
- Subscription status
- Commission rate
- Commission earned
- Last payment date

Notes panel:

- Internal partner notes.
- Tellio admin notes, if exposed to partner.
- Add note modal.

### Visual Detail

- The detail screen should feel reassuring and transparent.
- Use the timeline as the emotional center of the page.
- Make it obvious why a commission is pending or unavailable.

## Screen 5: Earnings / Commissions

### Purpose

Let partners understand earned, pending, and paid commissions.

### Page Structure

Top earnings summary:

- Total earned
- Pending approval
- Ready for payout
- Paid out

Commission table:

- Business
- Plan/payment reference
- Amount paid by business
- Commission percentage
- Commission amount
- Status
- Created date
- Paid date

Filters:

- Status
- Date range
- Business
- Plan

Status definitions panel:

- Pending: commission created but not paid.
- Approved/Ready: Tellio has confirmed it can be paid.
- Paid: payout has been completed.
- Reversed: payment was refunded or invalidated.

### Visual Detail

- This screen should feel accurate and finance-friendly.
- Numbers must align cleanly.
- Use clear spacing between amount, percentage, and status.
- Avoid over-decorating; trust matters more than flash here.

## Screen 6: Payouts

### Purpose

Show payout history and payout readiness. V1 should not imply automated bank transfers if they are not implemented yet.

### Page Structure

Payout readiness card:

- Current payable balance.
- Required minimum payout, if any.
- Next manual payout window or message.
- Bank/payment details status.

Payout history:

- Payout ID/reference
- Amount
- Date
- Status
- Method
- Notes

Payment details section:

- Account name
- Bank/payment provider
- Account number or masked details
- Edit/request update action

### Visual Detail

- Be transparent that payouts are handled by Tellio if that is the current process.
- Use a calm, trustworthy layout.
- Avoid UI that suggests instant withdrawal unless that feature exists.

## Screen 7: Partner Resources

### Purpose

Give partners materials they can use to explain Tellio to businesses.

### Content Sections

Sales materials:

- Tellio one-page overview.
- Feature summary.
- Pricing summary.
- Restaurant-focused pitch.
- Hotel-focused pitch, if available later.

Shareable assets:

- Referral link.
- QR code.
- Flyer/downloadable graphics.
- Short WhatsApp pitch.
- Short email pitch.

Training / guidance:

- How Tellio helps businesses.
- How to introduce Tellio.
- What to say during follow-up.
- Common objections and answers.

### Visual Detail

- Make this feel like a premium partner kit.
- Use beautiful document/resource cards.
- Each card should have a clear action:
  - View
  - Download
  - Copy
  - Share

## Screen 8: Partner Settings

### Purpose

Let partners manage their profile and payout information.

### Page Structure

Profile section:

- Name
- Email
- Phone
- Company name, if any
- Partner status

Referral settings:

- Referral code
- Referral link
- QR code

Payment details:

- Bank/payment information.
- Update request flow.
- Verification state.

Security:

- Password/change login details, if handled in partner app.
- Active sessions, later.

Support:

- Contact Tellio.
- Help email/WhatsApp.

### Visual Detail

- Settings should be clean and calmer than the dashboard.
- Keep sensitive/payment fields visually separated.
- Use confirmation modals for payment detail changes.

## Screen 9: Support / Contact Tellio

### Purpose

Give partners an easy way to ask questions or report an issue.

### UI Structure

Support entry points:

- Header help action.
- Settings support card.
- Business detail `Contact Tellio support`.

Support modal:

- Topic selector:
  - Commission question
  - Business attribution issue
  - Payout question
  - Referral link issue
  - General support
- Message textarea.
- Related business selector, optional.
- Submit button.

### Visual Detail

- The support UI should feel accessible and human.
- Do not make partners search for help.
- Keep the modal focused and short.

## Screen 10: Login / SSO Waiting States

### Purpose

Handle partner login and SSO transitions gracefully.

### Login Screen

The partner app should own this visible login screen. Tellio remains the auth authority behind the scenes, but partners should feel like they are signing into the partner portal, not the main dashboard.

- Title: `Tellio Partners`
- Subtitle: `Sign in to track referrals, earnings, and business progress.`
- Email field.
- Password field.
- Sign in button.
- Support link.

Submission behavior:

- The login form should submit to the partner app backend.
- The partner app backend should call Tellio's partner auth/SSO endpoint.
- The partner app should store its own host-only session cookies after Tellio validates the partner.
- The partner app should not validate passwords directly against the Tellio database.

### SSO Loading Screen

When redirecting/exchanging code:

- Centered Tellio mark.
- Short text:
  - `Connecting your partner account`
  - `Preparing your dashboard`
- Keep it clean and fast-feeling.

### Error State

If SSO fails:

- Title: `We could not connect your partner account`
- Copy with clear next action.
- Buttons:
  - Try again
  - Contact Tellio

## Admin-Aware States To Design

These are partner-facing states caused by Tellio admin actions:

- Partner account paused.
- Partner account disabled.
- Referral attribution under review.
- Commission pending.
- Commission reversed.
- Payout marked paid.
- Payment details need update.

Design these states as clear banners or status cards, not alarming full-screen errors unless access is blocked.

## Mobile Design Requirements

### Overview

- Earnings band appears first.
- Metric cards become a two-column grid or horizontal scroll strip.
- Referral link card should be easy to copy without hunting.
- Recent activity becomes a simple vertical list.

### Referred Businesses

- Table becomes stacked business cards.
- Filters become bottom sheet chips.
- Status journey can become a compact horizontal progress line.

### Earnings

- Amount summaries stay at the top.
- Commission table becomes transaction cards.
- Align amounts and statuses clearly.

### Referral Tools

- Referral link and QR code should be comfortable on small screens.
- Share actions should be large enough for thumb taps.
- Inputs must use at least 16px font size to prevent mobile browser zoom.

## Shared Components To Design

- Partner app shell
- Partner header/profile chip
- Referral link card
- QR code card
- Copy/share action button
- Earnings metric card
- Commission status chip
- Business referral row/card
- Referral journey timeline
- Recent activity item
- Payout summary card
- Payout history row/card
- Resource/download card
- Support modal
- Invite business modal
- Add note modal
- Empty states
- Loading skeletons
- SSO loading state
- Error states

## MVP Screens Checklist

- Partner Overview
- Referral Link / Invite Business
- Referred Businesses
- Business Detail
- Earnings / Commissions
- Payouts
- Partner Resources
- Partner Settings
- Support / Contact Tellio
- Login / SSO Loading and Error States

## Designer Guardrails

- Do not make it look like a generic affiliate dashboard.
- Do not make it feel like a crypto or trading app.
- Do not overemphasize money at the expense of business progress.
- Do not imply instant/automated payout if payout is manual in V1.
- Do not hide why a commission is pending.
- Do not use noisy charts where simple status and timeline views would be clearer.
- Keep referral link, referred businesses, earnings, and next actions always easy to find.
- Make every page answer: what did I bring in, what is happening now, what have I earned, and what should I do next?
