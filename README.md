# ☁️ CloudWise – Service Model and Cost Advisor

## 1. Project Overview

| Information | Details |
|---|---|
| Student Name | Saurabh Yadav |
| Roll Number | 2500320101043 |
| College | ABES Engineering College, Ghaziabad |
| Branch | Computer Science and Engineering |
| Subject | Fundamental Cloud Computing (25VA302) |
| Event | ABES Cloud Hackathon 2026 |
| Problem | Problem 2 – CloudWise |
| Participation | Individual |

**Project Summary:** A cloud advisor that recommends service models, compares costs, and simulates workload-based elastic scaling.

### Features

- IaaS, PaaS and SaaS recommendations.
- Public, private, hybrid and community cloud recommendations.
- Monthly cost comparison.
- 24-hour elasticity simulation.
- Workload templates.
- Cloud-based scenario storage and sharing.
- Side-by-side scenario comparison.
- Interactive charts and dashboard.
- Transparent recommendation rules.

## 2. System Parameters

The application uses the fictional ABES Cloud rate card. System parameters and pricing are defined in `lib/config.js`.

| Parameter | Value |
|---|---|
| Target Utilization | 70% |
| Minimum Instances | 1 |
| Scale-up Delay | 1 hour |
| Monthly Duration | 30 days |
| Monthly Hours | 720 |
| Reserved IaaS Discount | 40% |

### ABES Cloud Rate Card

| Service | Price | Capacity |
|---|---|---|
| IaaS Small | ₹4/hour | 100 req/s |
| IaaS Medium | ₹8/hour | 200 req/s |
| IaaS Large | ₹16/hour | 400 req/s |
| Reserved IaaS | 40% discount | Selected VM capacity |
| PaaS | ₹6/hour | 150 req/s |
| SaaS | ₹150/user/month | Unlimited |
| On-premise | ₹2,40,000/server | 400 req/s |
| Maintenance | ₹3,000/month/server | — |
| Storage | ₹2/GB/month | — |
| Data Transfer | ₹5/GB | — |

On-premise capital expenditure is distributed over 36 months.

### Scaling Formula

```
Required Instances = max(1, ceil(RPS / (Capacity × 0.70)))
```

### Simulation Assumptions

- The simulation starts with one instance.
- Scale-up requires one hour.
- Scale-down is immediate.
- Pending instances are not billed.
- An SLA breach occurs when available instances are fewer than required instances.
- Daily traffic repeats over a 30-day month.
- Reserved instances cover peak demand for 720 hours.
- Storage and transfer costs apply to cloud options.

### Workload Templates

- College ERP
- Food Delivery
- E-commerce

All prices are simulated for educational purposes.

## 3. Technical Architecture

### Architecture Diagram

![CloudWise Architecture](./architecture.png)

### Technology Stack

| Technology | Version |
|---|---|
| Next.js | ^15.5.9 |
| React | ^19.2.3 |
| Tailwind CSS | ^4.1.0 |
| Recharts | ^2.15.0 |
| Neon Serverless Driver | ^1.0.0 |
| Database | PostgreSQL |

### Cloud Architecture

| Layer | Platform | Service Model |
|---|---|---|
| Frontend | Vercel | PaaS |
| Backend | Next.js on Vercel | PaaS |
| Database | Neon PostgreSQL | DBaaS / PaaS |
| Source Code | GitHub | SaaS |
| Object Storage | Not required | N/A |

### Architecture Flow

```
User / Web Browser
         |
         v
Next.js Frontend
         |
         v
Serverless Backend
         |
         +-- Recommendation Engine
         +-- Cost Estimation
         +-- Elasticity Simulation
         |
         v
Neon PostgreSQL Database
```

### Service Model Justification

- **Vercel:** Managed hosting and serverless execution without manual infrastructure management.
- **Neon:** Managed PostgreSQL database for persistent scenario storage.
- **GitHub:** Hosted source code management and version control.

### Deployment Model

The application uses a public cloud deployment model.

### Project Structure

```
cloudwise/
├── app/
├── components/
├── lib/
│   └── config.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── schema.sql
└── README.md
```

### Cloud Concepts Demonstrated

- On-demand self-service
- Broad network access
- Resource pooling
- Rapid elasticity
- Measured service
- Cloud economics
- Cloud service models
- Cloud deployment models
- Stateless application design

## 4. Proof of Zero Cost

| Platform | Plan | Purpose |
|---|---|---|
| Vercel | Hobby | Application hosting |
| Neon | Free | PostgreSQL database |
| GitHub | Free | Source code hosting |
| Next.js | Open Source | Application development |
| Tailwind CSS | Open Source | User interface |
| Recharts | Open Source | Data visualization |

**Total Project Cost: ₹0**

No credit or debit card was entered, and no paid or pay-as-you-go plan was activated.

The ABES Cloud rate card represents fictional prices and does not generate actual charges.

## 5. Scaling to 800 Users

If 800 students access CloudWise simultaneously, the number of application requests and database operations will increase.

### Potential Bottlenecks

- Concurrent database connections.
- Database read and write operations.
- Serverless function execution limits.
- Increased API response times.
- Free-tier resource limits.

### Expected First Bottleneck

Database concurrency is a likely initial bottleneck when many users save or retrieve scenarios simultaneously.

### Scaling Strategy

- Horizontal scaling of serverless functions.
- Database connection pooling.
- Optimized database queries.
- Caching frequently accessed information.
- Stateless backend architecture.
- Rate limiting where necessary.

Vercel's serverless architecture can allocate additional execution capacity based on incoming requests, subject to platform limits.

Neon provides managed database infrastructure that supports application scaling.

Actual capacity for 800 concurrent users requires load testing and is not guaranteed by the free-tier plans.

## 6. Setup and API

### Prerequisites

- Node.js
- npm
- Git
- Neon PostgreSQL account

### Step 1: Clone Repository

```bash
git clone https://github.com/syadav-git/CloudWise---Service-Model-and-Cost-Advisor.git
```

### Step 2: Open Project

```bash
cd CloudWise---Service-Model-and-Cost-Advisor
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Database

1. Create a Neon PostgreSQL database.
2. Open the Neon SQL Editor.
3. Execute the SQL statements from `schema.sql`.
4. Obtain the database connection string.

### Step 5: Configure Environment Variables

Create `.env.local` using `.env.example`.

For Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Configure the following variables:

```env
DATABASE_URL=your_neon_connection_string
ROLL_NO=2500320101043
COMMIT_SHA=your_actual_commit_hash
```

| Variable | Purpose |
|---|---|
| DATABASE_URL | PostgreSQL connection string |
| ROLL_NO | University roll number |
| COMMIT_SHA | Deployment commit identifier |

Actual credentials must not be committed to GitHub.

### Step 6: Run Application

```bash
npm run dev
```

Open:

http://localhost:3000

### Production Build

```bash
npm run build
npm start
```

### API Documentation

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Application health and deployment verification |
| POST | `/api/estimate` | Workload-based cost estimation |

### Health Endpoint

Expected response format:

```json
{
  "roll_no": "2500320101043",
  "problem": 2,
  "commit": "actual_commit_hash"
}
```

### Cost Estimation API

The estimation API is intended to accept workload information in JSON format, including:

- Number of users.
- 24-hour traffic curve.
- Storage requirements.
- Data transfer requirements.
- OS-level control requirements.
- Campus data residency requirements.

The cost estimation covers:

- On-demand IaaS.
- Reserved IaaS.
- PaaS.
- SaaS.
- On-premise infrastructure.

### Application Pages

- Home
- Dashboard
- Create Scenario
- Compare Scenarios
- How We Decide

### Security and Data Persistence

- Environment variables for database credentials.
- Cloud database for persistent scenario storage.
- No sensitive credentials in public documentation.
- Separation of application configuration and business logic.

## 7. Important Links

| Resource | Link |
|---|---|
| Live Application | [Open CloudWise](https://cloudwise-ten-kappa.vercel.app/) |
| Health Endpoint | [Health Check](https://cloudwise-ten-kappa.vercel.app/health) |
| GitHub Repository | [Source Code](https://github.com/syadav-git/CloudWise---Service-Model-and-Cost-Advisor) |
| Architecture Diagram | [View Architecture](./architecture.png) |
| Demo Video | [Watch Demo](https://drive.google.com/file/d/1sXdf6125xVwUDnGIGY_4AIvLGPr9Hk4K/view?usp=sharing) |

## 8. Declaration

I declare that CloudWise is my individual project for the ABES Cloud Hackathon 2026.

I am responsible for understanding, verifying and explaining the application, its implementation and cloud architecture.

### AI Tools Used

| AI Tool | Purpose |
|---|---|
| ChatGPT | Concept clarification, debugging, development assistance and documentation |
| Claude AI | Code generation, development assistance and code optimization |

AI assistance has been transparently acknowledged. I take responsibility for understanding, verifying and explaining the complete project implementation.

---

**Developed by Saurabh Yadav**

ABES Engineering College, Ghaziabad

Cloud Hackathon 2026 | Problem 2 – CloudWise