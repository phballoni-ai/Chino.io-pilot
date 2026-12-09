# Chino Signal Desk · Pilot v0.1

A working pilot of the outbound system I would run as SDR at Chino.io. It turns regulatory deadlines and public signals into ranked accounts, compliant multi-touch sequences and CRM-ready records, with a human approving every touch.

## How to open it
Double-click `index.html`. It runs in any browser, offline except for fonts. There is no server and no install. Nothing is sent automatically.

## What's in the folder
| Path | What it is |
|---|---|
| `index.html`, `app.js`, `styles.css` | The pilot app: Desk, Architecture & security, CRM queue & audit log |
| `data/accounts.js` | 10 real accounts: trigger, decision makers, public contact data, sources |
| `data/rules.js` | Deadlines, channel policy per market, sequence templates, compliance gate |
| `docs/01-architecture.md` | The eight modules, the data zones and the tools for production |
| `docs/02-security-gdpr.md` | Lawful basis, minimisation, objection handling, processors, retention |
| `docs/03-sdr-playbook.md` | ICP, triggers, sequences, discovery questions, hand-off to AE |

## Demo script (3 minutes)
1. **Run today's scan.** The six stages light up and the accounts appear ranked. The deadline cards show live countdowns, and each card links to its source.
2. **Open Health Force.** Show the trigger, the decision makers and the email, which was published by the company. Go through the five touches, then approve Email 1. Every check in the compliance gate is green.
3. **Open Vera Health.** Email 1 is blocked because the address isn't verified. The system won't send to an unverified address. The LinkedIn touch can be approved.
4. **Filter Germany and open Kranus Health.** There's no cold email: the sequence starts on LinkedIn and with a call. The email step unlocks only when "consent received" is ticked.
5. **Type "we guarantee you'll be fully compliant" in any draft.** The gate fails and the Approve button locks.
6. **Open the CRM queue & audit log tab.** Show the record with its source, legal basis and retention rule, and the CSV export for HubSpot.

## What's real and what's a pilot
- **Real:** companies, triggers, founder names and roles from public press, and the links to sources.
- **Contact data:** public emails are only those the company published. "Pattern" emails are unverified hypotheses that the gate blocks.
- **Pilot:** scores, drafts and the legal policy. The policy is a proposal for Chino's legal team and isn't legal advice.
- **Exclusions:** existing Chino customers (from the website logos) are excluded.

## Next step with Chino's data
Connect the CRM (HubSpot or Salesforce) and the signal feeds, then let Chino's legal team sign off the per-market LIAs. From there the same flow becomes the daily SDR routine.
