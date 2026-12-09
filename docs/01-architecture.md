# 01 · Architecture

## Flow
```
[1 Signals] → [2 Enrich] → [3 Score] → [4 Compliance gate] → [5 Draft] → [6 Human approval] → [7 CRM sync] → [8 Report]
   Zone A        Zone B       Zone A          Zone B              Zone B          Zone B               Zone B          Zone A
```

## Data zones
| Zone | Holds | Retention |
|---|---|---|
| A · Public signals | Company-level facts from public sources. No personal data. | 12 months |
| B · Prospect data | Name, role, business email, LinkedIn URL, legal basis, consent flag | 12 months after last touch if no opportunity |
| C · Customer data | Only after a meeting is booked. Owned by the AE in the CRM. | Chino CRM policy |

## Modules
| # | Module | Job | Pilot | Production options |
|---|---|---|---|---|
| 1 | Signals | Detect a reason to call now | Curated list with sources | News/RSS APIs, BfArM DiGA directory, Sales Navigator alerts, Garante/ACN updates, job posts |
| 2 | Enrich | Who decides, how to reach them | Public press + LinkedIn search links | Sales Navigator, Apollo/Cognism (EU-hosted, GDPR-sourced, DPA) |
| 3 | Score | Order the day | Fit (0–40) + recency (0–30) + urgency (0–30) | CRM workflow or small Python job; weights owned by the sales lead |
| 4 | Compliance gate | Block what shouldn't go out | 9 automated checks | Same rules, plus suppression list synced from CRM unsubscribes |
| 5 | Draft | One pain, one deadline, one ask | Templates in IT/EN | LLM via business API with zero data retention, under a DPA |
| 6 | Human approval | Nothing auto-sends | Approve per touch | Approve per touch in HubSpot sequences / Outreach |
| 7 | CRM sync | One record of truth | CSV in HubSpot format | Native HubSpot/Salesforce integration, EU data centre |
| 8 | Report | Learn and adjust | KPIs on screen | Weekly dashboard: meetings, conversion, reply rate by segment |

## Scoring
- **Fit:** segment match with Chino's ICP (health tech, DiGA/DTx, hospital suppliers, non-EU entering the EU).
- **Recency:** fades linearly to 0 over 180 days after the trigger.
- **Urgency:** rises as the linked deadline approaches. It's full when the deadline is already live, as with NIS2 in Italy and GDPR Art. 27.
