---
title: "Example Project: Phishing Triage Dashboard"
slug: "example-phishing-triage-dashboard"
date: "2026-02-10"
description: "An illustrative dashboard for grouping reported emails, surfacing suspicious indicators, and documenting a triage decision."
category: "Cybersecurity"
tags:
  - Python
  - FastAPI
  - Security
status: "In progress"
featured: false
---

## Demo notice

This is an example project included with the starter. It is not a real security product, and it contains no real emails, credentials, or incident data.

## Overview

The dashboard is a workflow prototype for a small security team handling reported phishing emails. The goal is to reduce repetitive triage work without hiding the evidence behind a single risk score.

The example covers the interface and data model only. It does not include mailbox integration or automated response actions.

## Proposed workflow

1. A reported message enters a queue with its headers and a short reporter note.
2. The analyst reviews the sender, links, attachments, and authentication results.
3. Related reports are grouped so repeated messages can be handled together.
4. The analyst records a decision: malicious, suspicious, benign, or needs more information.
5. The decision and supporting evidence are written to an audit log.

## Data model sketch

```text
Report
  id
  subject
  sender
  receivedAt
  indicators[]
  reporterNote
  decision
  reviewedAt

Indicator
  type        # domain, url, attachment hash, header result
  value
  firstSeen
  source
```

The model keeps evidence separate from the decision so a reviewer can see why an item was classified.

## Design considerations

- Indicators are shown with their source and timestamp.
- The interface never executes links or attachments.
- Decisions require a short rationale.
- The queue supports keyboard navigation.
- Sensitive fields are omitted from logs.
- The system does not claim to detect every phishing message.

## Validation plan

The project is still in progress. The planned checks are:

1. Grouping logic works against a fixture of synthetic reports.
2. Every decision requires a reviewer and a rationale.
3. The UI handles missing headers without crashing.
4. The audit log records the decision without storing message bodies.
5. A reviewer can undo a decision before it is finalized.

No detection accuracy, user count, or incident outcome is claimed.

## Limitations

- No live mailbox integration.
- No automated blocking or quarantine.
- No production authentication.
- No measured detection performance.

## Technology stack

- Python
- FastAPI
- TypeScript
- Next.js
- PostgreSQL (planned)
