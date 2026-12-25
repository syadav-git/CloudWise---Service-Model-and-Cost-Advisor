# CloudWise
Cloud model, cost and autoscaling advisor for startups and businesses.

## Run
1. Create a free Neon database and run `schema.sql` in its SQL editor.
2. Copy `.env.example` to `.env.local` and fill it in.
3. `npm install && npm run dev`

## Assumptions
- Required = max(1, ceil(rps / (capacity × 0.7))).
- Hour 0 starts with 1 instance. Scale-up takes 1 hour; scale-down is immediate.
- SLA breach: available < required. A pending instance is not billed.
- The 24-hour curve repeats for 30 days.
- IaaS picks the cheapest single size. Reserved covers peak for 720 hours.
- Storage and transfer apply to all cloud options, including SaaS, not on-premise.
- On-premise: one unit per 280 req/s of peak (400 × 0.7).
