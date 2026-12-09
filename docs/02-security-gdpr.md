# 02 · Security and GDPR in the SDR process

Chino sells data protection, so the way we prospect is the first proof prospects see. This is a proposal for Chino's legal team to approve. It isn't legal advice.

## Lawful basis by market
| Market | Processing (CRM record) | Email | Calls | LinkedIn |
|---|---|---|---|---|
| Italy / most EU | Legitimate interest, Art. 6(1)(f), written LIA | Allowed to business addresses with an opt-out in every message | Business lines | Yes |
| Germany | Legitimate interest, written LIA | **Prior consent required** for advertising email, even B2B (UWG §7). Email only after a reply or explicit consent. | B2B on presumed consent | Yes, first channel |
| Non-EU contacts | GDPR applies to Chino as the controller in the EU | Allowed with an opt-out, business address only | Yes | Yes |

## What we collect
- **Yes:** company, role, name as published in a professional capacity, business email (verified), LinkedIn URL, trigger and source, legal basis, consent flag.
- **No:** private phone, home address, personal social accounts, health or other special-category data, family details.

## Compliance gate: automated checks before approval
1. Not an existing Chino customer
2. Not on the suppression list
3. Channel allowed in this market (Germany: email needs consent)
4. Opt-out line present in emails
5. Sender and company identified
6. No guarantees or legal conclusions ("fully compliant", "you are not compliant")
7. Email address verified, with its source recorded
8. No patient or health data in the message
9. Under 160 words

## Rights and objections
- A "no", an unsubscribe or a complaint puts the contact on the suppression list the same day, and the list syncs to every tool.
- If a contact asks where we got their data, we give the source and legal basis from the CRM record (Art. 14).
- Access and erasure requests go to Chino's DPO within one working day.

## Processors and tools
- Every tool has a DPA in place, EU hosting is preferred, and any transfer outside the EU uses SCCs.
- The LLM is used through a business API with zero data retention. Prompts contain only name, role and public company facts.
- Email is sent from Chino's domain with SPF, DKIM and DMARC. No purchased lists without documented GDPR sourcing.

## Access and audit
- SSO + MFA on CRM and sales tools, least privilege by role, and access removed on the last day of offboarding.
- Every approval, rejection, consent and suppression is logged with time and user.

## Retention
Prospect records with no opportunity are deleted 12 months after the last touch. The suppression list keeps the minimum needed to honour the objection.
