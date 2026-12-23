# n8n ChatAgent for Unions

**AI-powered chat widget for labor organizations running n8n**  
*A webhook-first WordPress chat interface that keeps data, logic, and compliance in your own automation stack.*

---

## 📦 Plugin Overview

| Field | Value |
|-----|------|
| **Contributors** | Jason Cox |
| **Tags** | chat, ai, live-chat, customer-support, webhook |
| **Requires WordPress** | 5.0+ |
| **Tested up to** | 7.1 |
| **Requires PHP** | 7.4 |
| **Stable Tag** | 1.0.25 |
| **License** | GPLv2 or later |
| **License URI** | https://www.gnu.org/licenses/gpl-2.0.html |

---

## 🚦 What This Plugin Is (and Is Not)

**n8n ChatAgent for Unions** is a **UI-only chat widget** for WordPress.

- ✅ No bundled AI model  
- ✅ No SaaS dependency  
- ✅ No hidden workflows  
- ✅ No third-party tracking  

Messages reach the n8n webhook you configure. WordPress proxies them by default; an optional direct browser route supports chat workflows that outlast a web host's connection limit.

You own:
- Storage
- Routing
- Moderation
- Compliance
- Safety enforcement

All of it lives in **your n8n flows**, not inside WordPress.

---

## 🧩 Description

This plugin drops a single floating chat window onto any WordPress site and immediately hands conversations off to an **n8n webhook**.

Because it is strictly a frontend shell:
- There is **no embedded AI brain**
- There is **no external service**
- There is **no opinionated workflow**

Defaults (copy, gradients, disclaimers, icons) are tuned for **labor organizations**, but **everything is customizable** from wp-admin.

> **Compatibility note**  
> This plugin is **only tested with n8n webhooks**. Other automation platforms *may* work, but are unverified. Test thoroughly before production use.

---

## ✨ Features

### 🔗 Webhook-First Architecture
- Every message is POSTed to your webhook (HTTPS required)
- Rendered output is exactly what your workflow returns
- No bundled AI or external processing

### 🪪 Union-Aware Metadata
- Logged-in users automatically send:
  - Name
  - Email
  - Username
  - Roles
  - IAM local identifier
  - HMAC-signed session token
- Guests send anonymous session + device/locale metadata

### 📎 Attachment Uploads (Mode-Controlled)
- Supports **PDF / JPG / PNG**
- Button visibility modes:
  - `Never`
  - `Always`
  - `Agent-controlled`
- Trigger uploads dynamically with a workflow keyword  
  *(default: `[ATTACHMENT_READY]`)*

### 📝 Custom Greetings & Disclaimers
- Optional welcome webhook call
- Fully custom greeting text
- Multi-line disclaimers with HTML + shortcode support
- Header subtitle supports links and CTAs

### 🎨 Brandable UI
- Custom launcher & bot avatars
- IAM color palette control
- Adjustable widget size
- Built-in SVG icons or custom images

### 🧭 Quick Actions & Human Handoff
- Configurable quick-action chips
- “Request a human” CTA
- Clean session resets

### 💾 Persistent Transcripts
- Cached in browser `localStorage`
- Survives page navigation
- Clears automatically on logout or “Start New Chat”

### 📱 Full-Screen Mobile Mode
- Safe-area aware overlay
- Scroll locking
- Floating launcher retained on desktop

### 🔐 Security Hardened
- WordPress nonces + capability checks
- HTTPS-only webhooks
- Server-side attachment sanitization
- Expiring HMAC tokens
- No tracking, no upsells, no external telemetry

---

## ⚙️ Settings Reference

Access via **wp-admin → n8n ChatAgent for Unions**

### Core Settings
- **Webhook Endpoint / Timeout**  
  HTTPS n8n webhook URL + response timeout (default 120s)

- **AI Assistant Name / Default Agent Identifier**  
  Display name + `agentId` passed to n8n for routing

- **Header Title & Subtitle**  
  Subtitle supports HTML, shortcodes, and helper links

### Attachments
- **Attachment Button Mode**  
  `Never` / `Always` / `Agent-controlled`

- **Prompt Keyword**  
  Phrase your workflow emits to surface the uploader  
  *(default: `[ATTACHMENT_READY]`)*

### Security & Identity
- **Union Token TTL**  
  HMAC token lifetime in seconds (600 recommended)

### Messaging
- **Chat Disclaimer Text**  
  Multi-line footer disclaimer (HTML supported)

- **Greeting Message**  
  Launcher hover bubble (optional)

- **Custom Welcome Message**  
  Skip initial webhook call and show static text instead

### Visuals
- **Bot Icon / Launcher Icon**  
  Built-in SVGs or custom uploads (~50×50px recommended)

### Optional Metadata
- **Visitor IP Lookup**  
  Adds city/country via `ip-api.com` (disable if needed)

---

## 🐞 Bug Fix Highlights

- Fixed attachment visibility + sanitization
- Prevented optional UI elements from blocking chat open
- Added resilient transcript caching
- Resolved double-encoding in admin textareas

---

## 🔍 Security & Privacy Notes

- Messages relay through a WordPress AJAX proxy by default. The proxy replaces browser identity fields with the current WordPress account.
- Direct delivery for logged-in members avoids a web host's short WordPress connection timeout. The n8n trigger must allow the website origin and verify the signed WordPress chat token before running chat tools.
- Optional IP lookup uses `http://ip-api.com`
- The webhook URL remains server-side unless direct delivery is enabled. Do not embed credentials or access keys in a direct-delivery URL.
- Transcript persistence is **browser-local only**
- Public chat requests require a WordPress nonce and a visitor token; those are not proof of account identity
- Connect the n8n Chat Trigger to a request that posts each message to `/wp-json/n8n-union-chat/v1/verify-message` before any other node runs. This route validates the short-lived WordPress token and replaces the claimed identity with the current account. A direct n8n webhook call without a valid token then fails before reaching chat tools.
- JS guarded against missing DOM nodes

---

## 📥 Installation

1. Upload `n8n-chatagent-for-unions` to `/wp-content/plugins/`
   > ⚠️ Zip the folder itself — WordPress rejects double-wrapped archives
2. Activate via **Plugins → Installed Plugins**
3. Configure via **n8n ChatAgent for Unions** in wp-admin
4. Load any frontend page — the widget auto-attaches to `<body>`

---

## ❓ Frequently Asked Questions

### Does it work without n8n?
Only n8n webhooks are officially supported.

### Where are conversations stored?
Nowhere in WordPress. Store transcripts in your automation stack.

### Can I customize the UI?
Yes — colors, icons, greetings, and disclaimers are configurable.  
For deeper changes, edit `assets/chat-widget.css`.

### Are attachments supported?
Yes. Visibility is controlled by **Attachment Button Mode**. Files are base64-encoded and forwarded to your webhook.

### Does it support authentication?
Yes. Logged-in WordPress user context is passed to n8n.

### What about shared computers?
Transcripts persist in `localStorage` until logout or reset.  
Advise members accordingly and note this in your privacy policy.

---

## 📝 Changelog

### 1.0.25

- Refresh the logged-in member's signed chat identity before each direct request, including after the page has been open past the token lifetime.

### 1.0.24
- Add optional direct browser-to-n8n delivery for logged-in members when hosting closes long WordPress requests.
- Accept text and structured n8n replies on the direct route; retain the existing WordPress proxy for guests and other installations.

### 1.0.23
- Recover completed replies after a failed website response without submitting the question to n8n again.
- Reject unreadable webhook responses and replies without usable text instead of displaying raw error bodies.
- Reduce visitor-status polling and pause it while a chat request is pending.

### 1.0.22
- Prefer the live WordPress posts result for latest-news questions, while also sending the question to AskBruno to preserve conversation context.

### 1.0.21
- Use the public WordPress posts feed when a latest-news chat request fails in the website widget.
- Show a retry message instead of raw browser errors, and restore a failed typed message to the input.

### 1.0.20
- Replace browser-supplied user identity with WordPress-verified identity before forwarding chat messages.
- Require a visitor session token and remove alternate identity fields from proxied payloads.
- Add a WordPress token-verification route for the n8n workflow to call before using member identity or tools.

### 1.0.19
- Keep a saved n8n conversation ID across page loads and rotate it when starting a new chat, matching the mobile clients' session handling without changing the WordPress visitor token.
- Send the authenticated WordPress user ID in `metadata.unionUser` and accept structured `content` replies.
- Show upstream HTTP and empty-response failures as errors instead of a misleading greeting.

### 1.0.18
- Updated the bundled Plugin Update Checker library from 5.6 to 5.7
- Hardened settings input handling and escaped starter-question textarea output

### 1.0.17
- Reviewed compatibility against the WordPress 7.0 field guide
- Fixed duplicate debug function declaration during plugin load
- Hardened proxied webhook AJAX calls with visitor-token validation
- Bumped asset/plugin versions for compatibility updates

### 1.0.16
- Enabled branch-only GitHub update checks
- Added generic `PLUGIN_UPDATE_GITHUB_TOKEN` support
- Updated the plugin URI to the real GitHub repository URL

### 1.0.15
- Added GitHub update support with Plugin Update Checker
- Added optional private repository token support
- Updated WordPress compatibility metadata

### 1.0.2
- Version bump to flush caches
- Hardened attachment rendering
- Removed redundant “Allow Attachments” toggle

### 1.0.1
- Added attachment visibility modes
- Configurable attachment trigger keyword
- Added `agentId` routing support
- Fixed disclaimer encoding issues

### 1.0.0
- Initial release
- Attachment uploads
- Rich metadata forwarding
- Full-screen mobile layout
- Webhook proxy to avoid CORS
- Local transcript caching
- Hardened JS bootstrap

---

**Built for unions. Controlled by you. Powered by n8n.**
