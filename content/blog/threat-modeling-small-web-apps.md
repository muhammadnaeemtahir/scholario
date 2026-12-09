---
title: "Threat Modeling for Small Web Applications"
slug: "threat-modeling-small-web-apps"
date: "2026-02-18"
description: "A lightweight threat-modeling workflow for small web applications, with questions, a data-flow checklist, and a mitigation table."
tags:
  - Security
  - Threat Modeling
  - Web Development
---

# Threat Modeling for Small Web Applications

Threat modeling often sounds like a process for large organizations with dedicated security teams. A small application still benefits from a short, structured conversation about what it stores, who can reach it, and what could go wrong.

The goal is not to produce a perfect document. The goal is to make risky assumptions visible before they become incidents.

## Four questions

A useful threat model can start with four questions:

1. **What are we building?** Describe the application, its users, and its data.
2. **What can go wrong?** List plausible threats against each asset and trust boundary.
3. **What are we doing about it?** Connect each credible threat to a mitigation or an accepted risk.
4. **Did we do a good job?** Review the model when the design, data, or deployment changes.

These questions are simple, but they force the team to name assumptions that are otherwise left implicit.

## Draw a small data-flow map

You do not need a formal diagramming tool. A list of components and connections is enough to start:

- browser or client;
- web server;
- authentication provider;
- application database;
- file or object storage;
- email or notification service;
- administrative interface;
- third-party APIs.

For each connection, note:

- what data crosses the boundary;
- whether the connection is authenticated;
- whether the data is encrypted in transit;
- who controls each endpoint.

The most useful boundaries are the ones where trust changes: public to authenticated, application to database, application to third-party service, and user input to rendered output.

## Use STRIDE as a prompt

STRIDE is a memory aid for categories of threat:

| Category | Question to ask |
| --- | --- |
| Spoofing | Can an attacker pretend to be another user or service? |
| Tampering | Can data be changed in transit or at rest? |
| Repudiation | Can an action be denied without evidence? |
| Information disclosure | Can data be exposed to someone who should not see it? |
| Denial of service | Can a user or dependency make the service unavailable? |
| Elevation of privilege | Can a low-privilege user gain more access than intended? |

Not every category applies to every component. The table is a prompt, not a checklist that must be completed mechanically.

## From threats to mitigations

A threat is only useful if it leads to a decision. A simple table keeps the reasoning visible:

| Asset | Threat | Mitigation | Owner |
| --- | --- | --- | --- |
| Session cookie | Theft through script injection | HttpOnly, Secure, SameSite cookies; output encoding | Web team |
| Admin action | Unauthorized access | Server-side authorization checks; audit log | Backend team |
| Uploaded file | Malicious content | Type and size validation; isolated storage | Platform team |
| Third-party API | Leaked credential | Secret manager; least privilege; rotation | Operations |

A machine-readable note can keep a small review searchable:

```yaml
asset: session cookie
threat: theft through script injection
impact: account takeover
mitigation: HttpOnly, Secure, SameSite cookies
reviewed: 2026-02-18
```

Every mitigation should be something the team can actually implement and verify. "Use best practices" is not a mitigation; "reject uploads above 10 MB and store them outside the web root" is.

## Questions for a small team

If time is limited, prioritize the questions with the highest chance of changing the design:

- Which endpoint can change data, and who is allowed to call it?
- Where is authorization enforced: in the UI, the API, or both?
- What happens if a third-party service returns unexpected data?
- Which logs would help investigate an incident, and which logs would leak sensitive data?
- What is the recovery plan if a secret is exposed?

## Revisit the model

A threat model is not a one-time document. Revisit it when:

- a new data store or third-party integration is added;
- authentication or authorization changes;
- the deployment model changes;
- a new class of user is introduced;
- an incident reveals an assumption that was wrong.

## Further reading

- [OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
