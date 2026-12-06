---
title: SafeWeb — A Security Portal Where Site Owners Scan and Fix Their Own Sites
description: A self-service portal where campus website owners handle everything themselves — scan requests, Korean reports, fixes and rescans, periodic-assessment replies, SSL certificates, and source-code scans. Verification instead of approval, and data that never leaves campus. (Piloting inside the security team)
date: 2026-12-04
tags: [Web Vulnerability Assessment, Self-Service, Data Sovereignty, AI Governance, nuclei, Python]
status: in-progress
featured: true
draft: false
---

## Overview

SafeWeb is a **self-service web security portal** for the people who run websites on our campus.
From one portal, a site owner can request a vulnerability scan, get a report in Korean, fix the
issues, and close them out with a rescan. The same portal handles periodic-assessment replies, SSL
certificate issuance and renewal, source-code scans, and the assessment reports we send to higher
authorities. I design and build it as part of the KAIST Information Security Team.

> Status: integration of the portal, the web scan engine, and the source-code scanner is complete,
> and SafeWeb is **piloting inside the Information Security Team**. Next come SSO integration and a
> full production install, then a phased rollout to department staff.

## Why it's needed

Scan notices, remediation reports, and data collection used to travel by email and spreadsheet. Site
owners found it hard to see what to fix and by when; the security team spent its time chasing replies.
The more websites there were, the worse the manual work became.

So the approach changed. Owners handle routine work themselves, and the security team focuses only
on what's overdue or unfixed. But self-service must not mean **anyone can scan any server**, and
results must **never leave the university**. Most of SafeWeb's design comes from holding those two lines.

## From request to closure

![From request to closure — no approval queue, all on campus](/projects/safeweb-flow-en.png)

- **Enter a domain → address-range check.** Anything outside the institution gets guidance and stops.
- **Prove ownership** with whichever one method the owner can actually do: a verification file, a
  six-digit code left in the access log, or a meta tag. It's kept for 90 days and reused for SSL requests.
- **Automatic scan** with open-source tools: ports → crawl → rules.
- **Korean report** with high/medium/low severity and deadlines (14 days for high, 30 for medium), and
  four short answers per finding: what it is, why it matters, how to fix it, how to confirm. Emails
  carry only counts and a link.
- **Fix → rescan.** "I fixed it" triggers an automatic comparison; zero open high/medium findings
  closes the case.

## Who does what

- **Site owners** land on "My tasks": fix deadlines, expiring certificates, reporting due dates, and
  expiring ownership, in one place. For periodic assessments they pick fixed · false positive · risk
  accepted · planned for each finding and write one line; the next round's rescan confirms it.
- **SSL certificates**: Linux servers get issuance and auto-renewal from a short install command
  ([SSL Manager](/projects/web-cert-automation/)); Windows and non-public servers use DNS validation.
- **Source-code scans**: uploaded code is analyzed on a campus server and deleted right after. Exposed
  secrets are flagged separately as "remove these first."
- **Security team**: the console surfaces "what needs action now," riskiest first, and handles
  false-positive and risk-acceptance approvals, assessment rounds, and audit logs.
- **Reporting to higher authorities**: designated department staff enter results in the official
  format; the security team validates them and generates the submission automatically.

## Design principles

1. **Verification instead of approval.** Address-range checks and ownership proof stop anyone from
   scanning a server that isn't theirs, without making owners wait. Approval is kept for decisions
   that are hard to undo, like opening a site to the internet.
2. **Scans must not hurt the service.** Daily limits per user, a cooldown per target, one scan at a
   time, and a request-rate cap. Rules that could cause outages or brute-force logins are excluded
   from the start.
3. **Data stays on campus.** Scans run only from a campus server; raw evidence is stored encrypted and
   opened only with a recorded reason; outbound connections are allowlisted and verified by testing.
   Scan results are, after all, **a map of that server's weaknesses**.
4. **Reports are built by rules.** Scanner output becomes a report through mapping tables and a Korean
   knowledge base on the server. The same input always gives the same report, and every sentence can be
   traced to the rule that produced it.
5. **AI only inside clear boundaries** — see below.
6. **Plain language.** "7 days overdue," not "D+7," in both Korean and English.

## AI only inside clear boundaries

Everything from scan to report is produced **without external AI**, using fixed rules and tables, so
results are reproducible and traceable. Result summaries, false-positive judgment, chatbots, and AI
second-pass code review were deliberately ruled out.

Only two uses of AI are under consideration, and both are off by default:

- **Guidance drafts** from public rule metadata only, published after human review.
- **Report polishing (design)**, sending only narrative text with sensitive values replaced by placeholders.

![AI polishing for reports, with data kept on campus (design)](/projects/safeweb-ai-boundary-en.png)

The key safeguard in report polishing is **stopping the restore**. If even one placeholder comes back
missing or changed, automatic restoration halts, because restoring anyway could attach one server's
vulnerabilities to another server's name. The placeholder map, evidence, and result tables never
leave the server.

AI coding tools used to build SafeWeb follow the same rule: they run only in a development environment
holding synthetic data, never on production servers, and code flows one way, development → tagged
release → production. It's the development-side counterpart of the
[AI guardrail research](/projects/ai-security-guardrail/).

## Architecture

The portal, the web scan engine, and the source-code scanner run as separate parts on campus servers.

- **Scan engine**: open-source tools such as nmap, katana, and nuclei run in an isolated environment
  per job, one job at a time through a queue, with the target domain pinned to its IP so a scan can't
  wander elsewhere. Results go back to the portal as signed events.
- **Rule updates**: weekly public releases, verified by signature and checksum, swapped in only after
  tests pass, and rolled back on failure.
- **Reports**: parse → map severity → Korean knowledge base → mask secrets and deduplicate → result
  page, PDF, XLSX. PDFs are generated on download and never stored.
- **Sign-in**: university SSO for users; administrators add a **passkey**.
- **Interface**: 70+ screens designed, following Korea's government design system (KRDS), with dark
  mode and mobile layouts, and a design review focused on accessibility and mobile.

## Next

1. SSO integration
2. Production install: outbound blocking, source-code scanning made internal-only, automatic rule updates
3. Live scanning and rollout to department security contacts
4. **One flow for opening a site to the internet** (design): new sites, three-year renewals, and access
   requests merged into one flow. "Ready to apply" requires zero open high/medium findings and that the
   scanned IP is the IP being opened; requester, department reviewer, and approver must be different
   people, enforced in code.
5. AI report polishing, built in stages within the boundary above
