# Superloop App — Final Implementable Product Spec

## 1) Product Summary
Build a mobile-first rewards app for Superloop riders that makes bus travel feel useful, social, and worth repeating.

The app should do four things well:
- Track journeys and award Superloop Credits (SLC) transparently.
- Let users redeem SLC for cash-out, local vouchers, or charity donations.
- Add lightweight, opt-in social play on eligible bus journeys.
- Explain impact clearly with privacy controls that are easy to understand.

## 2) Product Principles
- **Trust first:** no hidden tracking, no confusing loyalty/privacy bundle.
- **MVP before fantasy:** launch with one core journey loop, then expand.
- **Opt-in social:** chat, games, and friend features must be optional.
- **Explain the numbers:** impact and rewards need visible formulas and receipts.
- **Accessibility by default:** readable typography, motion controls, keyboard support, and screen-reader labels.

## 3) Scope

### In scope for v1
- Account creation and sign-in
- Journey detection and SLC balance
- Dashboard with balance, recent journeys, and impact summary
- Redemption for cash, vouchers, and charity
- Journey history
- Opt-in games on bus
- Basic chat during active games
- Settings, privacy, and accessibility controls
- Notifications for journey credit, invite, and redemption status

### Out of scope for v1
- Full social network/follow system
- Public global chat outside bus journeys
- Advanced AI personalization
- Complex merchant portal
- Annual “Wrapped” and referral system
- Real-time live leaderboard across the entire network

## 4) Target User Stories
- As a rider, I want to see that my bus trips are being credited correctly.
- As a rider, I want to redeem points without hidden fees or confusing steps.
- As a rider, I want to opt out of social features without losing core rewards.
- As a rider, I want short, fun, optional games during the ride.
- As a rider, I want to understand what my travel saved in carbon terms.

## 5) Core User Journey

### A. Onboarding
1. User signs up with email or phone.
2. User verifies account.
3. User sees a short explainer: what SLC is, how journeys are counted, and what can be redeemed.
4. User chooses privacy defaults:
   - rewards only
   - rewards + journey history
   - rewards + journey history + social features
5. User lands on the dashboard.

### B. Journey Tracking
1. User boards an eligible Superloop bus.
2. App detects a valid journey via backend signal or transit integration.
3. Journey is added to history.
4. SLC is credited after validation.
5. User gets a notification with the journey summary.

### C. On-Bus Play
1. Eligible riders receive an invite for a journey-based game.
2. User can join or ignore without penalty.
3. If joined, the user enters a lobby with simple chat and a countdown.
4. User plays one short game.
5. Results, SLC bonus, and receipt are shown.

### D. Redemption
1. User opens the redemption hub.
2. User chooses cash, voucher, or charity.
3. User enters an amount and sees the exact conversion before confirming.
4. Redemption is processed.
5. User gets a status receipt and transaction history entry.

## 6) Information Architecture

### Primary navigation
- Home
- Journeys
- Play
- Redeem
- Settings

### Supporting surfaces
- Invite overlay
- Game lobby
- Game results
- Redemption confirmation
- Privacy and accessibility screens

## 7) Functional Requirements

### 7.1 Authentication and account
- Email/phone sign-up and sign-in.
- Password reset.
- Optional social sign-in later.
- Account deletion with confirmation.
- Session timeout and re-authentication for sensitive actions.

### 7.2 Dashboard
Show:
- current SLC balance
- recent journey credits
- carbon impact summary
- latest redemption status
- next eligible play opportunity

The dashboard should answer three questions immediately:
- What do I have?
- What changed today?
- What can I do next?

### 7.3 Journey history
Each journey entry should include:
- route name/number
- date and time
- distance or estimated distance
- SLC earned
- carbon impact estimate
- any linked game activity

### 7.4 SLC reward logic
Define a simple, explainable reward model:
- base journey credit for valid trips
- bonus credit for completing an eligible game
- optional streak or milestone bonuses later

Each reward must show:
- how it was calculated
- when it was applied
- whether it is pending or confirmed

### 7.5 Redemption
Support three redemption paths:

#### Cash out
- minimum withdrawal threshold
- bank account verification
- clear exchange rate
- processing ETA
- downloadable receipt

#### Local vouchers
- browse partner offers
- filter by category and distance
- generate a redeemable voucher code or QR code
- show expiry date and merchant instructions

#### Charity donation
- browse approved charities
- show impact conversion
- confirm donation receipt
- provide shareable acknowledgment

### 7.6 Games
Keep the game system intentionally small for v1:
- one quiz game
- one word/puzzle game
- 5–10 minute duration
- mobile-friendly and low-friction

Game rules:
- join only when on eligible journeys
- rewards are server-verified
- disconnects do not auto-award prizes
- the game can be skipped without penalty

### 7.7 Chat
Chat should be:
- only available during an active game lobby or game session
- text-first in v1
- limited in length
- moderated with report/block controls

### 7.8 Settings, privacy, accessibility
Settings must separate these concepts clearly:
- **Rewards tracking:** needed for SLC and journey history
- **Journey history:** whether the user wants to see stored trips
- **Social features:** invites, chat, and friend-style interactions
- **Analytics:** optional service improvement data

Accessibility controls:
- text size
- theme
- reduced motion
- high contrast
- screen-reader friendly labels

## 8) Data Model

### Core entities
- **User**
  - id, name, contact info, verification status, preferences
- **Journey**
  - id, route, start/end time, distance, status, reward amount
- **RewardLedgerEntry**
  - id, type, amount, source, status, timestamp
- **Redemption**
  - id, type, amount, destination, status, fees, timestamps
- **GameSession**
  - id, journey id, game type, participants, result, reward
- **ChatMessage**
  - id, session id, sender id, content, moderation status
- **MerchantOffer**
  - id, merchant, category, location, voucher rules
- **Charity**
  - id, name, description, verification status, donation rules

### Ledger rule
Use a wallet/ledger model rather than editing balances directly.
- balance is derived from ledger entries
- every credit and debit is auditable
- failed or reversed actions create reversal entries

## 9) Trust, Safety, and Compliance
- Verify all rewards server-side.
- Never let the client decide final SLC payout.
- Record moderation events for chat and game abuse.
- Provide block/report flows.
- Keep receipts for all redemptions.
- Make privacy copy plain English, not legal wallpaper.
- Add fraud checks for repeated withdrawals, suspicious sessions, and duplicate accounts.

## 10) Impact Methodology
Show environmental impact with a simple explanation:
- estimate journey distance
- compare bus emissions to a standard car benchmark
- display the formula used
- label all impact figures as estimates unless verified by transit data

Avoid exaggerated claims like “saved polar bear habitats” unless there is a real, defensible metric behind them.

## 11) MVP Screen Set

### Required screens
- Splash / loading
- Sign up / sign in
- Verify account
- Onboarding
- Home dashboard
- Journey history
- Redemption hub
- Redemption detail / confirmation
- Play invite
- Game lobby
- Game screen
- Game results
- Settings / privacy
- Support / help

### Required overlays
- invite modal
- report/block modal
- redemption confirmation
- low-balance warning
- account verification prompt

## 12) Non-Functional Requirements
- fast initial load
- graceful offline or weak-signal handling
- accessible contrast and type scale
- low battery and low data usage mode
- auditability for rewards and redemptions
- clear empty states and error states

## 13) Edge Cases
- journey is detected but later invalidated
- user joins a game and disconnects
- redemption fails after user confirms
- voucher expires before use
- user opts out of social features
- duplicate journey credit is attempted
- moderation flags a message after it was sent

Each edge case must return the user to a safe state with a clear message and no hidden balance changes.

## 14) Build Phases

### Phase 1 — MVP
- auth
- journey tracking
- dashboard
- SLC ledger
- cash redemption
- journey history
- settings and privacy

### Phase 2 — Engagement
- voucher redemption
- charity donation
- one quiz game
- basic lobby chat
- notifications

### Phase 3 — Retention
- second game type
- badges
- richer journey insights
- better moderation tools

### Phase 4 — Expansion
- annual wrap
- referrals
- friend features
- merchant enhancements

## 15) Acceptance Criteria
- A user can sign up, complete onboarding, and reach the dashboard.
- A valid journey creates a history entry and credits SLC correctly.
- A user can redeem SLC through at least one fully working path.
- A user can opt out of social features without losing core rewards.
- A game invite can be joined, completed, and paid out server-side.
- All balances and redemptions are visible in history.
- Accessibility settings visibly affect the UI.
- Privacy settings are understandable without legal interpretation.

## 16) Recommended Product Changes vs. the Original Docs
- Remove or defer high-risk features like public chat, massive global leaderboards, and heavy social sharing.
- Replace “Buffy” as the center of the product with a secondary mascot role, not the core UX.
- Simplify rewards to a ledger-based system with explicit receipts.
- Keep social play strictly on-bus and opt-in.
- Make privacy controls separate from rewards so users can keep the app useful without oversharing.
- Launch with one or two polished games instead of many partial ones.

## 17) Final Recommendation
Ship a focused rewards-and-journeys MVP first. If the reward loop proves sticky, expand into games, vouchers, charity, and social features in that order.

