# PRD 01: Authentication & User Onboarding

> **Feature Owner:** Product Lead
> **Version:** 1.0 | **Status:** Draft
> **Platform:** Responsive Web App (Mobile, Tablet, Desktop)
> **Launch:** V1 — Global

---

## 1. Feature Overview

### What
A frictionless authentication system using Phone OTP as the sole sign-in method. Designed for global users with auto-detected country codes, multi-language support, and minimal profile requirements. The system supports guest browsing with gated actions that require authentication.

### Why
- Phone OTP is the lowest-friction auth method for the primary demographic (Gen Z, mobile-first)
- No passwords to remember, no email verification delays
- Phone numbers are globally unique identifiers
- Enables future SMS-based retention hooks (wishlist alerts, trip reminders)

### Success Metrics

| Metric | Target | Measurement |
|---|---|---|
| OTP request → verified | < 30 seconds median | Backend analytics |
| Sign-up completion rate | > 75% of users who enter phone number | Funnel analytics |
| OTP delivery success rate | > 98% globally | SMS provider dashboard |
| Drop-off at OTP screen | < 15% | Funnel analytics |
| Returning user login time | < 10 seconds | Session analytics |

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-1.1 | New visitor | Browse the landing page and preview the app without signing up | I can evaluate SONDER before committing |
| US-1.2 | New visitor | Sign up using only my phone number | I don't need to create a password or remember credentials |
| US-1.3 | New visitor | See my country code auto-detected | I don't have to manually search for +91, +1, etc. |
| US-1.4 | New visitor | Receive an OTP within 10 seconds | I'm not left waiting and wondering if it worked |
| US-1.5 | New visitor | Retry OTP if I didn't receive it | I'm not stuck on a dead screen |
| US-1.6 | Authenticated user | Return to the app and be automatically logged in | I don't re-authenticate every session |
| US-1.7 | Authenticated user | Log out and switch accounts | I can use SONDER with a different phone number |
| US-1.8 | Authenticated user | Delete my account and all data | I have full control over my data (GDPR/privacy) |
| US-1.9 | User in Japan | See the UI in Japanese automatically | The app feels native to my language |
| US-1.10 | User on desktop | Complete the same auth flow as mobile | The experience is consistent across devices |

---

## 3. Detailed User Flow

### 3.1 Guest Browsing (Pre-Auth)

```
Landing Page
  │
  ├─ [Explore the app] → Home Feed (read-only mode)
  │     User can browse destination cards, scroll feed
  │     GATED ACTIONS (trigger auth prompt):
  │       • Save/bookmark a destination
  │       • Drop a TikTok link
  │       • View Taste Graph
  │       • Share a trip
  │
  └─ [Begin Your Journey] → Auth Flow (Step 3.2)
```

### 3.2 New User Registration

```
Step 1: Phone Number Input
  ├─ Auto-detect country code via IP geolocation
  ├─ Show country flag + dial code (e.g., 🇮🇳 +91)
  ├─ User taps country selector to override if needed
  ├─ User enters phone number
  ├─ Client-side validation:
  │     • Format check (E.164 standard)
  │     • Length check per country
  │     • No alphabetic characters
  │
  ├─ [Continue] button pressed
  │
Step 2: OTP Verification
  ├─ 6-digit OTP sent via SMS
  ├─ Auto-focus on OTP input field
  ├─ Auto-read OTP from SMS (mobile browsers with WebOTP API)
  ├─ Timer: 30-second countdown before "Resend OTP" is enabled
  ├─ On correct OTP:
  │     ├─ New number → Create account → Step 3
  │     └─ Existing number → Login → Home Feed
  │
  ├─ On incorrect OTP:
  │     ├─ Show inline error: "Incorrect code. Try again."
  │     ├─ Allow 3 attempts before lockout
  │     └─ After 3 failed attempts: "Too many attempts. Try again in 5 minutes."
  │
  ├─ Resend OTP:
  │     ├─ Available after 30-second timer expires
  │     ├─ Max 3 resends per session
  │     └─ After 3 resends: "Still not receiving? Try a different number."
  │
Step 3: Minimal Profile (Optional)
  ├─ Screen: "What should we call you?"
  ├─ Single text input: display name (not unique, not a username)
  ├─ Character limit: 2–30 characters
  ├─ [Skip] → default display name = "Traveler"
  ├─ [Done] → Proceed to Vibe Onboarding (PRD 02)
```

### 3.3 Returning User Login

```
App Load
  ├─ Check for valid session token in browser storage
  ├─ Token valid → Auto-login → Home Feed
  ├─ Token expired → Phone Number Input → OTP → Home Feed
  └─ Token missing → Landing Page (guest mode)
```

### 3.4 Multi-Device Access

```
User logs in on Device B
  ├─ New session created on Device B
  ├─ Device A session remains active (no forced logout)
  ├─ Taste Graph, saves, and trips sync across devices in real time
  └─ Max 5 concurrent sessions; 6th login invalidates oldest session
```

### 3.5 Account Deletion

```
Settings → Account → Delete Account
  ├─ Warning screen: "This will permanently delete your Taste Graph,
  │   saved destinations, trips, and all personal data."
  ├─ Confirm with OTP (re-verify identity)
  ├─ 7-day grace period:
  │     ├─ Account is deactivated immediately
  │     ├─ Data deletion scheduled for 7 days later
  │     └─ User can re-login within 7 days to cancel deletion
  └─ After 7 days: all PII and user-generated data purged permanently
```

---

## 4. Functional Requirements

### Authentication

| ID | Requirement |
|---|---|
| FR-1.01 | System SHALL support phone number authentication via 6-digit SMS OTP |
| FR-1.02 | System SHALL auto-detect user's country code from IP geolocation |
| FR-1.03 | System SHALL provide a searchable country code selector with flag icons |
| FR-1.04 | System SHALL validate phone numbers against E.164 format before sending OTP |
| FR-1.05 | System SHALL deliver OTP via SMS within 10 seconds of request |
| FR-1.06 | System SHALL support WebOTP API for auto-reading OTP on supported mobile browsers |
| FR-1.07 | System SHALL expire OTP after 5 minutes |
| FR-1.08 | System SHALL allow a maximum of 3 OTP verification attempts per OTP |
| FR-1.09 | System SHALL allow a maximum of 3 OTP resend requests per session |
| FR-1.10 | System SHALL enforce a 30-second cooldown between OTP resend requests |
| FR-1.11 | System SHALL lock the phone number for 5 minutes after 3 failed OTP attempts |
| FR-1.12 | System SHALL rate-limit OTP requests to 10 per phone number per 24 hours |
| FR-1.13 | System SHALL create a new user account if the phone number is not in the database |
| FR-1.14 | System SHALL log in the existing user if the phone number matches an account |

### Session Management

| ID | Requirement |
|---|---|
| FR-1.15 | System SHALL issue a JWT access token (1-hour expiry) and refresh token (30-day expiry) on successful auth |
| FR-1.16 | System SHALL store tokens in HTTP-only secure cookies (web) |
| FR-1.17 | System SHALL auto-refresh the access token using the refresh token without user interaction |
| FR-1.18 | System SHALL allow up to 5 concurrent active sessions per account |
| FR-1.19 | System SHALL invalidate the oldest session when a 6th session is created |
| FR-1.20 | System SHALL provide a "Log out" action that clears all local tokens |
| FR-1.21 | System SHALL provide a "Log out all devices" action in settings |

### Profile

| ID | Requirement |
|---|---|
| FR-1.22 | System SHALL allow users to set a display name (2–30 characters, Unicode supported) |
| FR-1.23 | System SHALL default display name to "Traveler" if skipped |
| FR-1.24 | System SHALL allow users to change their display name at any time from settings |
| FR-1.25 | System SHALL NOT require display names to be unique |

### Guest Mode

| ID | Requirement |
|---|---|
| FR-1.26 | System SHALL allow unauthenticated users to view the landing page |
| FR-1.27 | System SHALL allow unauthenticated users to browse the home feed in read-only mode |
| FR-1.28 | System SHALL prompt authentication when a guest attempts: save, TikTok drop, view Taste Graph, or share |
| FR-1.29 | System SHALL preserve the user's intended action and complete it after successful authentication |

### Localization

| ID | Requirement |
|---|---|
| FR-1.30 | System SHALL auto-detect browser/OS language preference on first visit |
| FR-1.31 | System SHALL display UI in the detected language if a translation is available |
| FR-1.32 | System SHALL fallback to English if the detected language is not supported |
| FR-1.33 | System SHALL provide a manual language override in settings |
| FR-1.34 | System SHALL support minimum 10 languages at V1 launch: English, Hindi, Spanish, French, German, Portuguese, Japanese, Korean, Thai, Arabic |
| FR-1.35 | System SHALL support RTL layout for Arabic and other RTL languages |

### Account Deletion

| ID | Requirement |
|---|---|
| FR-1.36 | System SHALL require OTP re-verification before account deletion |
| FR-1.37 | System SHALL deactivate the account immediately upon deletion request |
| FR-1.38 | System SHALL provide a 7-day grace period before permanent data deletion |
| FR-1.39 | System SHALL allow re-login within the grace period to cancel deletion |
| FR-1.40 | System SHALL permanently delete all PII and user-generated data after the grace period |
| FR-1.41 | System SHALL retain anonymized, aggregated analytics data after deletion |

---

## 5. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-1.01 | Performance | OTP delivery latency < 10 seconds for 95th percentile globally |
| NFR-1.02 | Performance | Auth flow (phone input → home feed) < 30 seconds median |
| NFR-1.03 | Reliability | SMS delivery rate > 98% across all supported countries |
| NFR-1.04 | Security | OTPs SHALL be generated using cryptographically secure random number generators |
| NFR-1.05 | Security | OTPs SHALL NOT be logged or stored in plaintext |
| NFR-1.06 | Security | All authentication endpoints SHALL be rate-limited to prevent brute-force attacks |
| NFR-1.07 | Security | Phone numbers SHALL be stored hashed (for lookup) and encrypted (for display) |
| NFR-1.08 | Accessibility | Auth flow SHALL be fully navigable via keyboard |
| NFR-1.09 | Accessibility | All form inputs SHALL have associated ARIA labels |
| NFR-1.10 | Accessibility | Error messages SHALL be announced to screen readers |
| NFR-1.11 | Privacy | System SHALL comply with GDPR, CCPA, and India's DPDP Act |
| NFR-1.12 | Scalability | Auth system SHALL support 100,000 concurrent OTP requests |

---

## 6. Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC-1.01 | A new user on a device with Indian IP | They open the auth screen | Country code is pre-filled as 🇮🇳 +91 |
| AC-1.02 | A user enters a valid phone number | They tap Continue | An OTP is delivered within 10 seconds |
| AC-1.03 | A user enters the correct 6-digit OTP | They submit | A new account is created and they are redirected to Vibe Onboarding |
| AC-1.04 | A user enters an incorrect OTP 3 times | They attempt a 4th time | They see "Too many attempts. Try again in 5 minutes." |
| AC-1.05 | A returning user with a valid session token | They open the app | They are auto-logged in to the Home Feed without any auth prompt |
| AC-1.06 | A user's access token expires | The app makes an API request | The refresh token is used to obtain a new access token transparently |
| AC-1.07 | A user deletes their account | 7 days pass | All PII and user data is permanently deleted from all systems |
| AC-1.08 | A user deletes their account | They re-login within 3 days | Their account is restored with all data intact |
| AC-1.09 | A guest user taps "Save" on a destination card | Auth prompt appears | After successful OTP login, the destination is automatically saved |
| AC-1.10 | A user in Japan opens the app | Browser language is detected as Japanese | All UI text renders in Japanese |

---

## 7. Out of Scope (V1)

- Social login (Google, Apple, Facebook)
- Email + password authentication
- Two-factor authentication (beyond OTP)
- Biometric login (Face ID, fingerprint)
- Username/handle system
- Profile photos or avatars
- Public profiles or social features
- SSO for enterprise/team accounts

---

## 8. Dependencies & Risks

| Dependency | Risk | Mitigation |
|---|---|---|
| SMS provider (Twilio / MSG91) | Delivery failure in certain countries | Multi-provider failover (primary + backup SMS gateway) |
| IP geolocation service | Incorrect country detection behind VPN | Allow manual country code override |
| WebOTP API | Not supported on all browsers/OS | Graceful fallback to manual OTP entry |
| Phone number portability | User changes phone number, loses access | Future: add account recovery via email (V2) |
| Regulatory compliance | SMS registration requirements vary by country | Consult legal for sender ID registration per country |

---

## 9. Open Questions

| # | Question | Impact | Proposed Resolution |
|---|---|---|---|
| OQ-1.1 | Should we support WhatsApp OTP as a fallback for countries with low SMS delivery rates? | Delivery reliability | Evaluate after launch; add WhatsApp Business API in V1.5 if SMS failure rate > 5% in any country |
| OQ-1.2 | Should guest users see a partial Taste Graph forming based on their browsing, even before auth? | Cold start / engagement | Recommend YES — track anonymous signals in local storage, merge into account on sign-up |
| OQ-1.3 | Do we need a separate "welcome back" screen for returning users, or silent auto-login? | UX polish | Recommend silent auto-login (no welcome screen — it's friction) |
