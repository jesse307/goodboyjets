# Good Boy Jets

Independent pet-aviation marketing and informational website for [goodboyjets.com](https://goodboyjets.com).

Pet owners can estimate ballpark private-jet costs, review verified destination entry rules, and submit a charter inquiry. Good Boy Jets does not own or operate aircraft. Inquiries flow to a DOT 14 CFR Part 295 air charter broker.

## v1 features

- Editorial homepage with trust strip
- Interactive **Pet Private Jet Cost & Entry Rules Tool**
- Charter quote inquiry form
- `POST /api/inquiries` lead endpoint
- Part 295 and veterinary/customs disclosures

Every rule, fee, timeline, and cost range on the public site is taken from the verified research brief dated December 28, 2026.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Lead webhook

Set `LEAD_WEBHOOK_URL` to forward each validated inquiry as structured JSON.

```bash
LEAD_WEBHOOK_URL=https://example.com/hooks/goodboyjets
```

If the variable is unset, the endpoint still validates the inquiry and returns a confirmation. The webhook URL is never sent to the browser.

## Scripts

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Legal positioning

Good Boy Jets (`goodboyjets.com`) is a marketing and informational website only. It is not a direct air carrier or air charter broker. All flights are operated by properly certificated FAA Part 135 (or equivalent international) direct air carriers.
