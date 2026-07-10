# Networked Public-Address Control & Integration Platform

*A secure, multi-zone Public Address (PA) announcement system with a modern remote-control API and integration layer.*

---

## Overview

This project is an end-to-end **Public Address (PA) automation platform** that lets a facility
broadcast live and pre-recorded audio announcements to independent speaker **zones** across a
multi-building campus (e.g. *Block A–D* and a *Prayer hall*), and — critically — lets **other
systems and remote operators control the whole platform over the network**.

The facility is driven by an open-source telephony core that streams audio to IP speakers and
specialized audio endpoints. On top of that core, the platform adds a **standalone control
service** that exposes every operation — play, stop, pause, volume, live broadcast, recording,
and real-time status — through a **single, authenticated, well-documented interface**, so the
system can be operated from a dashboard, a building-management system, or a simple script on
any machine on the network.

**Problem it solves:** originally the PA could only be driven from one on-site operator screen.
This platform turns it into a **programmable, integration-ready service** that third parties can
securely control and monitor remotely, with every action authenticated and audited.

---

## Key Features

- **Multi-zone announcement control** — play different announcements to different zones
  simultaneously, then stop, pause, or resume any zone independently.
- **Two ways to connect, one engine** — a modern **HTTP/JSON REST API** for software
  integrations, *and* a lightweight **TCP command gateway** (short coded commands over a plain
  socket) for clients that can't run heavyweight HTTP libraries. Both share the same security,
  logic, and audit trail.
- **Live status & monitoring** — query which zones are online, which are busy, and exactly what
  is playing where, in real time.
- **Real-time event stream** — a WebSocket feed pushes state changes to connected dashboards the
  instant they happen, whether triggered remotely or by a local operator.
- **Secure by design** — every request is authenticated with per-client API keys and role-based
  permissions; keys can be issued and revoked instantly; all traffic can be encrypted with TLS.
- **Full auditability** — every command is logged with who did it, what they did, and the
  outcome.
- **Resilient integration** — the platform keeps working (audio still plays) even when optional
  downstream systems are temporarily unreachable, failing safe instead of failing silently.
- **Zero hard-coded configuration** — network addresses are resolved at install time, so the
  same software deploys cleanly onto a fresh site without code changes.

---

## System Architecture

The platform follows a **layered, service-oriented architecture** that cleanly separates the
remote-facing control layer from the underlying audio engine and data stores.

```
                 ┌──────────────────────────────────────────────┐
  Remote client  │            CONTROL SERVICE (API)             │
  or dashboard   │  • REST API (HTTP/JSON)                      │
  ───────────────▶  • TCP command gateway (coded commands)      │
     (secured,    │  • Real-time event stream (WebSocket)        │
      key-based)  │  • Authentication, roles, audit logging      │
                 └───────────────┬──────────────────────────────┘
                                 │  (translates requests into the
                                 │   platform's native operations)
        ┌────────────────────────┼───────────────────────────────┐
        ▼                        ▼                                ▼
  Telephony / audio        Database                    Operator MMI system
  engine (drives            (zones, endpoints,          (on-site control PC —
  the speakers &            sessions, keys,             kept in sync so remote
  live broadcasts)          audit records)             and local views agree)
```

**Design principles that shaped it:**

- **One shared execution path** — both the REST API and the TCP gateway funnel through the same
  internal operation layer, so security, logging, and business rules are guaranteed to behave
  identically no matter how a client connects.
- **Separation of concerns** — the control service is decoupled from the audio engine; it acts
  as a secure, documented *gateway* rather than reinventing the underlying system.
- **Fail-safe over fail-silent** — unreachable dependencies produce clear, structured errors,
  never a false "success."

---

## Technology Stack

| Area | Technologies |
|---|---|
| **Language** | Python |
| **Web / API framework** | FastAPI, Pydantic (data validation), Uvicorn (async server) |
| **Real-time** | WebSockets, asynchronous I/O (asyncio) |
| **Networking / protocols** | TCP socket programming, HTTP/REST, custom line-based command protocol, TLS/SSL encryption |
| **Database** | PostgreSQL |
| **Telephony / audio core** | Asterisk (VoIP/PBX), SIP/PJSIP endpoints, AMI (management interface) |
| **Security** | API-key authentication, role-based access control, hashed secrets, per-client key issuance & revocation, audit logging |
| **Deployment / operations** | Linux, systemd services, air-gapped/offline deployment, configuration management |
| **Documentation** | Technical & end-user guides authored in Markdown, delivered as PDF/DOCX |

---

## Engineering Highlights

- **Designed and built a networked control layer** that exposes a complex, single-operator audio
  system as a secure, multi-client platform — usable from software integrations *or* a plain
  terminal.
- **Delivered two complementary client interfaces** (a REST API and a compact TCP command
  protocol) on a shared core, so non-technical and technical clients alike can drive the system
  without duplicating logic.
- **Implemented end-to-end security**: authenticated, role-gated access with instantly
  revocable per-client keys, optional TLS encryption, and a complete audit trail of every action.
- **Diagnosed and fixed a real production defect** where announcements to specialized audio
  endpoints could not be stopped — tracing the issue to how the audio engine identified live
  channels and implementing a reliable resolution.
- **Built operational tooling and documentation** — command-line administration utilities and
  layered documentation (a full technical reference plus a plain-language operator guide) so the
  platform can be run and integrated by others.

---

## Skills Demonstrated

Back-end & API development · Distributed system integration · Network programming · Real-time
systems · Database design · Security & authentication · Systems architecture · Production
debugging · Linux deployment & operations · Technical writing.
