import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `Solo dev: sell tax-season upload pages to CPA firms, demo first. $0 start: free Netlify + Stripe link; AI assistant does volume.

H0-4: Assistant lists 120 CPA firms (1-10 staff) via Google Maps 'CPA near me' + state board directory, with emails. Pain: January clients email W-2s insecurely; staff chase docs. Template: branded page, checklist, upload form to firm inbox.

H4-48: Assistant builds 40 demos/day (name, logo) on free Netlify subdomains, emails owners:
Subject: Built [Firm]'s tax upload page
'Hi [Name], clients will email you W-2s in January. I built [Firm] a page to upload vs a checklist: [link]. On your domain: $149 flat, live today, paid by card link on completion. Reply yes, I install it; no reply, demo deleted Friday.'
Bump: 'Demo deletes Friday: [link]. $149, live today.'

H48-72: Install on payer's subdomain, test upload, send Stripe link; files transfer after payment.

Math: 120 sent, ~96 ignored, 9 replies, 4 x $149 = $596 (~$578 after fees). $500+ in 72h, $0 spent.`;

// Deterministic: fixed text, no clock/random/network. ENTRY_OUTPUT is a
// local-test override only; the gate path is /output/entry.txt.
const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
