---
title: "One Command to HTTPS: Certificate Automation for Campus Web Servers"
description: "One command installs automatic Let's Encrypt issuance and renewal on web servers run by departments, labs, and clubs. Built with a student in a School of Computing course and in production since May 2026. No certificate has expired so far, and it won the Grand Prize in the MSIT Information Security Idea Contest."
date: 2026-07-01
tags: [TLS, Let's Encrypt, ACME, DNS-01, Automation, DevSecOps, Award]
featured: true
draft: false
---

## Overview

KAIST's web services are run by individual departments, labs, and clubs. Owners change often, most
have never configured TLS, and the security team has no account or path into their servers. So
certificates kept failing the same way: owners were tracked down right before expiry, the private key
of the institutional wildcard certificate was copied by hand onto many servers, and the real
inventory was reconciled in a spreadsheet every quarter.

**SSL Manager** changes that. A server owner runs **one command, once**. From then on a small program
on the server (**tracer**) renews and reports on its own every week, and a **management portal**, used
only by the security team, checks the result again from outside.

> Status: **in production** since May 2026 and rolling out. The goal is to move every server we own
> to automatic renewal before maximum certificate lifetimes drop to 100 days in March 2027.

> **Grand Prize**, 2026 Information Security Idea Contest, Ministry of Science and ICT —
> [the story (in Korean)](/ko/blog/ssl-manager-msit-award/)

## Built together

SSL Manager started in the School of Computing's *CS Project* course. The Information Security Team
joined as mentor and set the **operating requirements and security rules** (private keys never leave
the server, the portal never reaches into a server, an owner's job is one command), and Yohan Kim, a
computing student, built the **certificate management program and the automatic installer**. On the
security team I own those rules and the operational design, apply the system to real campus servers,
and keep building the verdict rules and extensions.

## Why public certificates

The first design went the other way: a private ACME CA (step-ca) issuing internal certificates. It
worked, but the cost landed on exactly the people this project was meant to help.

- Every server had to **fetch and trust a root CA** first, and when that failed, owners couldn't
  diagnose it alone.
- Clients outside that trust store (phones, outside visitors, API consumers) still saw warnings.
- The CA itself became one more piece of infrastructure to run and protect.

Switching to **Let's Encrypt** removed all three. Every browser already trusts it, so there's no trust
setup and no private trust anchor to defend.

The other reason is **copies of private keys**. An institutional wildcard certificate exists on as
many servers as it's installed on, so one leak puts every institutional name at risk. When each
server gets its own certificate with its own key, a leak affects only that server's name.

## Five principles

| Principle | How |
| --- | --- |
| ① Private keys never leave the server | Issuance runs on the server itself |
| ② The portal never reaches into a server | The server connects first, weekly, to ask and report |
| ③ An owner's job is one command | tracer handles detection, checks, and guidance |
| ④ Separate "unknown" from "broken" | Anything not verified is shown as "unverified" |
| ⑤ Don't confuse a front end's certificate with the server's | Compare what the server reports with what's seen from outside |

## Architecture

![Architecture — every connection starts from the server](/projects/kaist-cert-architecture-en.png)

- **The server connects first.** tracer runs weekly, asks the portal what to do, reports, and exits.
  There is no path from the portal into a server.
- **Private keys stay on the server.** The ACME client (certbot on Linux, simple-acme on Windows)
  generates the key on the server and only gets it signed by Let's Encrypt. The portal stores state,
  never secrets.
- **The portal looks again from outside.** Every 6 hours it connects over public HTTPS only and reads
  the certificate actually being served. It never goes inside.
- The portal is FastAPI, PostgreSQL, and React, shipped as one Docker image, and only the security
  team signs in, through institutional SSO.

## First install: once per server

When the security team registers a server, the portal generates a command for that server. The owner
first runs a **pre-flight command**, which installs nothing and only checks readiness, so Let's
Encrypt's failure quota (5 per hour) isn't wasted. Then the **one-line install** finishes in a minute
or two:

```text
[1/6] Preparing
      Scope of this command = certificate + security check + hardening (once)
[2/6] Asking SSL Manager about this server
[WARN] Registered web server is 'nginx', actual is 'apache' → running for apache
[3/6] Registering automatic renewal
      The private key is created on this server and never leaves it
[4/6] Issuing the certificate → applied to apache config
[4.5/6] Applying security baseline
      [applied] sshd retry and delay limits
      [failed]  fail2ban did not start → rolled back
      [skipped] disable password login (key-based login not confirmed)
[5/6] Reporting to SSL Manager
[6/6] Valid until 2027-02-01 (89 days left)
All done.
```

This is a trimmed real install (domain and dates are examples). It detects the real web server, shows
changes before making them, and skips anything it can't prove safe. Owners judge success by one line,
"All done." The instructions include this screen and a table of messages that are safe to ignore, so
owners can decide on their own without asking.

## Every week: what tracer does

![What tracer does every week, then exits](/projects/kaist-cert-weekly-en.png)

1. **Ask the portal** for the domains to issue and the latest version.
2. **Update itself.** The portal can't get into the server, so tracer updates itself: the new build
   must pass a hash check and a test run before the swap, and a failure keeps the old version
   running. A fleet-wide kill switch guards against a bad build.
3. **Pre-flight** the web server and the validation path.
4. **Renew**, only within 30 days of expiry.
5. **Read what's served**: the certificate the web server is actually using.
6. **Report** status and failure reasons, then exit.

The server reports weekly; the portal checks from outside every 6 hours. **Ten days without a report
raises "reporting stopped"**, catching a stopped renewer while certificates are still valid.

## Reading the same certificate in four places

A "renewed successfully" report wasn't enough. Some servers sit behind a WAF that terminates TLS for
them; some containers kept serving the old certificate after getting a new one. So the same
certificate is read in four places: ① and ② by tracer inside the server, ③ and ④ by the portal
connecting from outside.

| Verdict | ① Issued cert | ② Web server config | ③ Via the domain | ④ Directly to the server IP |
| --- | --- | --- | --- | --- |
| Healthy | A | A | A | A |
| Front end answers (fine) | A | A | B | A |
| Front end intercepts | A | A | B | B |
| Serving the old cert | A | B | B | B |

A and B are certificate fingerprints; the same letter means the same certificate. Not reaching ④ isn't
treated as a problem, since many setups expose only the front end. This comparison finally separates
"a WAF in front shows a different certificate (fine)" from "renewed, but the web server still serves
the old one (act now)."

## Servers that can't open port 80: DNS-01

![HTTP-01 for most servers, DNS-01 for closed ones](/projects/kaist-cert-validation-en.png)

The default is **HTTP-01**: Let's Encrypt connects to the validation path on port 80, and the WAF in
front passes only that path to the origin. It's the only inbound connection to the server.

But plenty of servers can't open port 80 to the internet. What blocked them wasn't being
"internal-only"; it was proving ownership over port 80. So **DNS-01** became an option:

- The institutional zone gets **one CNAME per server**, once; the TXT value that changes on every
  renewal is written only to a **validation-only delegated subzone**.
- **Only the portal** can write DNS. tracer only asks; the portal checks the name belongs to that
  server, writes with a key limited to TXT records, and deletes the value after issuance. No server
  ever holds DNS credentials.
- The delegated nameserver runs **alone on a separate machine in the DMZ**. Internet queries end there
  and never reach the internal network.

It isn't a full migration: DNS-01 puts the portal on every renewal's path, so it's reserved for
servers that can't open port 80 and for Windows. (tracer support shipped; production rollout follows
the nameserver move.)

## Windows

On Windows the hard part comes after issuance: the certificate store, the IIS binding, and the
private-key permissions, on every renewal. That's delegated to the proven **simple-acme**, wrapped to
report through the same API in the same format as Linux. Same portal, same verdict rules. With DNS-01
on top, issuance won't need to touch IIS configuration at all. (Validating on real hardware.)

## Security, by consent, while we're there

The security team can't get into servers, except at the moment an owner runs the install command. So
the command carries a security scope, and **the command you run is the scope you consent to**.

| Install option | Certificate + auto-renewal | Security baseline (once, at install) | Weekly security report |
| --- | --- | --- | --- |
| With hardening (recommended) | ● | ● | ● |
| Check only | ● | – | ● |
| None | ● | – | – |

Checks are the items from KISA's critical-infrastructure vulnerability assessment guide that can be
judged from a remote report: SSH password login, brute-force protection, firewall, open ports, pending
security updates, shared private keys, legacy TLS, and so on. Changes are shown before they're made,
skipped when they can't be proven safe, and reversible with one line. Weekly runs only read, and
private keys, accounts, and config contents are never collected. The portal sends tracer the **name**
of a known action, never a command string.

## If something is breached, how far does it spread?

| Breach | Impact | Mitigation |
| --- | --- | --- |
| One server | Only that server's key and token | Portal accepts "own domain only" — contained |
| The portal | No private keys, but it distributes tracer, so a bad binary could spread | Remaining risk — release signing with a separate key under review |
| The DNS delegation key | Certificates for names of servers on DNS-01 | Nameserver separated from the portal, key limited to TXT, opt-in only |

An honest weakness: tracer's hash currently comes from the same portal, so hash checks alone can't
stop a compromised portal. Release signing with a separate key is the next step.

## What operating it taught me

The scariest thing was **a failure that looks like success**.

| What happened | What was wrong | Fix |
| --- | --- | --- |
| Issuance failed | tracer reported "success," so nobody knew | Report failures and reasons as they are |
| Couldn't read certificate info | Recorded as "no renewal," leaving gaps in history | Distinguish "couldn't read" from "none"; history restored |
| Containerized web server | Served the old certificate after renewal | Per-server reload command |
| Server behind a WAF | WAF's certificate flagged as "wrong" | Four-place comparison rules |
| Web server type typed by owners | Wrong input broke issuance | tracer detects it |
| Nameserver next to the portal | Internal firewall blocked outside queries | Moved to a separate machine in a DNS DMZ |

One lesson: **record "none," "failed," and "unknown" as different values.**

## Asset visibility

Upload the institution's registered domain list and the portal narrows it step by step: does it
respond, is it on campus, does it use HTTPS, does the security team own it, does it need action now.
Each step records why a name dropped out, and each upload is diffed against the last. A quarterly
spreadsheet exercise became automatic, and it tells us what to move first as lifetimes shrink (100
days in 2027, 47 days in 2029).

## Where it stands, and what's next

- Enrolled servers renew and report weekly on their own, cross-checked from outside every 6 hours.
  **Zero** issued certificates have expired or come within 30 days of expiry.
- Built without commercial software or extra budget.
- The remaining bottleneck is **people**, not technology: installs and reinstalls both need owners to act.

Next: reinstall old tracer versions that can't self-update → move the nameserver to the DMZ and put
DNS-01 into production → first Windows enrollment → move wildcard-certificate copies to per-server
certificates, then retire the old key. Certificate requests and status will move into
[SafeWeb](/projects/safeweb/), the self-service portal for site owners.

## Applying it elsewhere

1. Start by **auditing your domain list**. That alone surfaces wildcard copies and expiry risk.
2. Whether servers can reach **outbound 443**, whether **port 80** can be opened, and whether a **DNS
   subzone can be delegated** decides whether you start with HTTP-01 right away or negotiate DNS-01 first.
3. Three ideas carry over as-is: servers connect first, four-place comparison, and consent expressed
   as the install command itself.
