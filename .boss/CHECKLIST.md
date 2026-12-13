# Site checklist

Tick each item only after it is verified. Write "n/a: reason" for items that do not apply.

## Gates
- [x] Design gate approved (Sketchbook draft + Higgsfield mockups hf-A-home.jpg, hf-B-tool.jpg, hf-C-blog.jpg)
- [ ] Brand gate approved
- [ ] Deploy gate approved

## Intake + plan
- [ ] Real facts collected; missing ones listed as placeholders
- [ ] Legal details collected (name, address shown/hidden, grievance officer, refunds, country)
- [x] DESIGN.md written
- [x] PLAN.md with frozen interfaces and env-var names
- [ ] Neon plan review done and findings handled

## Build
- [ ] tsc 0 errors, lint 0, all tests pass, build OK, check.sh OK
- [ ] No placeholder text, no console.log, no starter files
- [ ] Images optimised (webp/avif, sized, width/height set)

## Devices
- [ ] 320 / 375 / 390 / 430 px with no horizontal scroll
- [ ] 768 and 1024 px, portrait and landscape
- [ ] 1280 / 1440 / 1920 px
- [ ] Mobile landscape 844x390
- [ ] Reduced motion, dark scheme, 200% zoom
- [ ] Keyboard only: focus visible, Esc works, focus trapped in dialogs
- [ ] Slow 4G, offline errors, static fallback for 3D/film on phones

## Edge cases
- [ ] Empty, very long, emoji, RTL and script-tag input in every field
- [ ] Double submit, refresh mid-flow, back/forward, deep and hash links
- [ ] 404 and error pages, language switch, expired session
- [ ] Time edges (hours, midnight, timezone)
- [ ] End-to-end flow script passes
- [ ] Console: 0 errors, 0 hydration warnings
- [ ] Lighthouse mobile: Performance, Accessibility, Best Practices and SEO each 90 or higher (or reason noted)
- [ ] Accessibility audit and UI review done

## Security
- [ ] .env files ignored and never committed; history clean
- [ ] No secrets in the client bundle, source maps or briefs
- [ ] Headers: CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors, COOP
- [ ] Server-side validation, length caps, rate limits, CORS allowlist, Origin check
- [ ] Turnstile on public forms; no personal data in logs; retention set
- [ ] Auth hardened (if any): PKCE, state, CSRF guard
- [ ] workers_dev and preview URLs off; HTTPS redirect on
- [ ] npm audit has no high findings; unused dependencies removed
- [ ] Private details hidden (address, phone, email as agreed); .boss/ and raw assets not deployed

## Brand
- [ ] Logo SVG (light and dark), icon.svg, favicon.ico, apple-icon, 192/512 maskable icons, manifest
- [ ] OG and Twitter images 1200x630, under 200 KB, with alt text

## SEO and AI
- [ ] Unique title, description and canonical on every page
- [ ] robots, sitemap, llms.txt
- [ ] JSON-LD that fits the site; name, address and phone identical everywhere
- [ ] hreflang (if more than one language); noindex on private pages

## Payments (n/a if nothing is sold)
- [ ] Pricing approved; dry-run diff approved; discount codes approved
- [ ] env --check prints ok; keys only in .env.local / host secrets
- [ ] Checkout and portal need auth; customerId comes from the server; plan/period allow-list
- [ ] Webhook verifies the raw body, 403 on a bad signature, skips duplicate events, endpoint registered
- [ ] Entitlement checks fail closed; free-plan enrolment order follows the docs
- [ ] No KELVIQ_ values in the client bundle; tested up to the checkout page only

## Compliance
- [ ] prelaunch-compliance run; done / needs input / needs a lawyer lists recorded

## Red-team
- [ ] Neon local attack: no high or medium findings left
- [ ] security-review and code-review done

## Live
- [ ] All routes return 200; 404 works; headers present; OG preview renders
- [ ] Live flows work end to end
- [ ] Budgeted live attack: all PASS
- [ ] Live Lighthouse on mobile and desktop

## Handoff
- [ ] LOG summary written; done / needs input / needs a lawyer lists sent
- [ ] All work committed and pushed
