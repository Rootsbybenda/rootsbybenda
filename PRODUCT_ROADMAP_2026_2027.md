# ROOTS BY BENDA - PRODUCT ROADMAP 2026-2027

**Document Version:** 1.0
**Created:** February 3, 2026
**Last Updated:** February 3, 2026
**Owner:** Roots by Benda Team

---

## EXECUTIVE SUMMARY

Roots by Benda is a cosmetic regulatory intelligence platform designed to help formulators, brands, and regulatory professionals navigate global compliance requirements. This roadmap outlines the strategic product development plan from Q1 2026 through 2027, transitioning from a free-tools platform to a comprehensive SaaS offering.

### Vision Statement
*"The single source of truth for global cosmetic regulatory compliance."*

### Mission
Democratize access to cosmetic regulatory intelligence through data-driven tools, expert-curated content, and AI-powered compliance assistance.

---

## CURRENT STATE ASSESSMENT (February 2026)

### Platform Assets

| Asset | Current Count | Status |
|-------|---------------|--------|
| Ingredient Database | 552 ingredients | Live (HTML/JS) |
| Ingredient Decoder | 1 tool | Live, working |
| Regulatory Knowledge Base | 601+ files, 4000+ records | Backend ready |
| Blog Articles | 15+ articles | Live |
| Free Compliance Tools | 14 tools | In future-deploy |

### Existing Free Tools (In Development)

| Category | Tools |
|----------|-------|
| Core Compliance | Claim Checker, China Market Entry, Heavy Metal Limits, MoCRA Check |
| Regional Specific | PFAS Tracker, Korea Functional, UK-EU Divergence, Halal Check |
| Classification | Product Classifier, 82 Allergen Checker |
| Reference | Deadline Calendar, Tools Hub |
| Database | Ingredient Decoder, Ingredient Database |

### Technical Stack
- **Frontend:** HTML, CSS (Tailwind), JavaScript
- **Hosting:** Netlify (implied from _redirects)
- **Data:** JSON files, static site
- **Design System:** Dark theme (#1A1A1A), Brand green (#3A7D44), Inter + Playfair Display fonts

---

## PHASE 1: MVP ENHANCEMENT

### Timeline: Q1 2026 (January - March 2026)

### Milestone Summary
- **Goal:** Maximize free user value and email capture
- **Theme:** "Give Value First"
- **Target Users:** Individual formulators, indie brands, regulatory curious

---

### 1.1 FREE TOOLS EXPANSION

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| "Can I Sell in China?" Calculator | P0 | Enhanced NMPA pathway assessment with detailed requirements checklist | 2-3 days |
| Multi-Jurisdiction Claim Checker | P0 | Extend existing tool to 15+ jurisdictions with risk scoring | 3-4 days |
| Heavy Metal Limits Comparison | P0 | Add 4 more jurisdictions, export to PDF | 2 days |
| Deadline Countdown Widget | P1 | Embeddable widget with notification signup | 2 days |
| Ingredient Safety Score | P1 | Visual risk indicator per ingredient | 3 days |
| Batch Ingredient Checker (Free Tier) | P2 | Check up to 10 ingredients at once | 2 days |

#### Technical Requirements
```
- JavaScript modules for each calculator
- JSON data files for jurisdiction rules
- PDF generation library (jsPDF or html2pdf.js)
- Email capture integration points
- Widget embed code generator
```

#### Dependencies
- Regulatory data validation (ensure accuracy)
- Legal review of disclaimer language
- UX/UI design for new tools

#### Success Metrics
| Metric | Target | Measurement |
|--------|--------|-------------|
| Tool Pageviews | 10,000/month | Google Analytics |
| Tool Completion Rate | 60%+ | Event tracking |
| Email Capture Rate | 15% of tool users | ConvertKit/Mailchimp |
| Time on Site | 3+ minutes | GA4 |

---

### 1.2 DATABASE GROWTH

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Grow to 5,000 Ingredients | P0 | Target 200/day acquisition | Ongoing (daily) |
| Search by Concern/Flag | P0 | Filter by "banned", "restricted", "allergen", "PFAS" | 3-4 days |
| Compare Ingredients Feature | P1 | Side-by-side comparison of 2-5 ingredients | 3 days |
| Ingredient Categories | P1 | Add functional category taxonomy | 2 days |
| Alternative Ingredients Suggestions | P2 | "If you can't use X, try Y" | 4-5 days |

#### Technical Requirements
```
- Enhanced search indexing (consider Algolia or Lunr.js)
- Faceted search UI component
- Comparison table component
- Category taxonomy data structure
- Alternative ingredient mapping data
```

#### Database Schema Enhancement
```json
{
  "ingredient": {
    "id": "string (CAS or unique ID)",
    "inci_name": "string",
    "common_names": ["array of strings"],
    "cas_number": "string",
    "ec_number": "string",
    "function": ["array of functions"],
    "category": "string (surfactant, preservative, etc.)",
    "concerns": {
      "allergen": boolean,
      "banned_regions": ["EU", "US", etc.],
      "restricted_regions": ["EU", "CN", etc.],
      "pfas": boolean,
      "microplastic": boolean,
      "cmr": boolean,
      "endocrine_disruptor": boolean
    },
    "limits": {
      "EU": { "max_concentration": "string", "product_types": [] },
      "US": { "max_concentration": "string", "notes": "string" },
      "CN": { "max_concentration": "string", "special_cosmetics": boolean }
    },
    "alternatives": ["array of ingredient IDs"],
    "citations": ["array of source references"],
    "last_updated": "ISO date string",
    "regulatory_history": [
      { "date": "ISO date", "action": "string", "jurisdiction": "string" }
    ]
  }
}
```

#### Dependencies
- Data entry workflow (Perplexity -> Claude -> JSON)
- QA process for ingredient accuracy
- Citation verification process

#### Success Metrics
| Metric | Target | Measurement |
|--------|--------|-------------|
| Total Ingredients | 5,000 by end of Q1 | Database count |
| Daily Additions | 200 minimum | Daily tracking |
| Search Usage | 1,000 searches/week | Event tracking |
| Search Success Rate | 80% find what they need | User feedback |

---

### 1.3 CONTENT EXPANSION

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| 10 Priority Blog Articles | P0 | Fill content gaps identified via keyword research | 2-3 hrs each |
| 3 Lead Magnet PDFs | P0 | High-value downloadable resources | 4-6 hrs each |
| Email Capture Integration | P0 | ConvertKit/Mailchimp setup | 2-3 days |
| Content Calendar | P1 | 3-month editorial plan | 1 day |
| SEO Optimization | P1 | JSON-LD, meta tags, internal linking | 2-3 days |

#### Lead Magnet Concepts

| PDF Title | Target Audience | Email Gate |
|-----------|-----------------|------------|
| "Global Heavy Metal Limits Cheat Sheet" | Formulators | Yes |
| "2026 Regulatory Deadline Calendar" | All | Yes |
| "China Market Entry Decision Tree" | Brands exporting to China | Yes |
| "82 EU Allergens Quick Reference" | EU-market formulators | Yes |
| "MoCRA Compliance Checklist" | US-based brands | Yes |

#### Technical Requirements
```
- Email service integration (ConvertKit or Mailchimp)
- PDF download with email gate
- Double opt-in workflow
- Welcome email sequence (3-5 emails)
- Analytics for email signups
```

#### Dependencies
- Content writing capacity
- Graphic design for PDFs
- Email marketing platform selection
- GDPR-compliant consent forms

#### Success Metrics
| Metric | Target | Measurement |
|--------|--------|-------------|
| Email List Size | 2,500 subscribers by end Q1 | Email platform |
| Blog Traffic | 5,000 sessions/month | GA4 |
| PDF Downloads | 500/month | Event tracking |
| Email Open Rate | 35%+ | Email platform |

---

### 1.4 PHASE 1 RESOURCE NEEDS

| Resource | Hours/Week | Duration | Notes |
|----------|------------|----------|-------|
| Development | 15-20 hrs | 12 weeks | New tools, database features |
| Content Writing | 8-10 hrs | 12 weeks | Blog posts, PDFs |
| Data Entry | 10-14 hrs | Ongoing | 200 ingredients/day |
| Design | 5 hrs | 12 weeks | Tool UI, PDF layouts |
| Marketing | 5 hrs | 12 weeks | Social media, outreach |

#### Estimated Costs
| Item | Cost | Notes |
|------|------|-------|
| Email Marketing Platform | $0-50/month | Free tier until 1000+ subs |
| Search Tool (Algolia) | $0-35/month | Free tier available |
| PDF Library | $0 | Open source options |
| Analytics | $0 | Google Analytics 4 |
| **Total Q1** | **$0-250** | Bootstrap phase |

---

### 1.5 PHASE 1 RISKS

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Data accuracy issues | Medium | High | Multi-source verification, citation requirement |
| Low email conversion | Medium | Medium | A/B test lead magnets, optimize CTAs |
| Development delays | Medium | Medium | Prioritize P0 features, defer P2 |
| Competitor tool launches | Low | Medium | Focus on data depth and accuracy |
| Burnout from daily data entry | High | High | Batch work, celebrate milestones |

---

## PHASE 2: PAID TIER LAUNCH

### Timeline: Q2 2026 (April - June 2026)

### Milestone Summary
- **Goal:** Launch subscription service with first paying customers
- **Theme:** "Compliance Pro"
- **Target Users:** Professional formulators, regulatory consultants, small brands

---

### 2.1 USER AUTHENTICATION & ACCOUNTS

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| User Registration/Login | P0 | Email + password, magic link option | 1-2 weeks |
| User Dashboard | P0 | Saved ingredients, reports, settings | 1 week |
| Profile Management | P1 | Company info, preferences, notification settings | 3-4 days |
| Password Reset Flow | P0 | Secure reset via email | 2 days |
| Session Management | P0 | Secure token handling, auto-logout | 2 days |

#### Technical Requirements
```
- Authentication service (Auth0, Supabase, or custom)
- Secure password hashing (bcrypt)
- JWT or session-based auth
- Database for user data
- HTTPS enforcement
- GDPR-compliant data handling
```

#### Architecture Decision: Auth Provider Options

| Option | Pros | Cons | Recommendation |
|--------|------|------|----------------|
| **Supabase** | Free tier, PostgreSQL, built-in auth | Newer platform | Best for MVP |
| Auth0 | Enterprise-grade, lots of integrations | Expensive at scale | Future option |
| Firebase Auth | Google ecosystem, generous free tier | Google lock-in | Alternative |
| Custom | Full control | Significant dev effort | Not recommended |

---

### 2.2 SUBSCRIPTION MANAGEMENT

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Stripe Integration | P0 | Subscription billing infrastructure | 1 week |
| Pricing Page | P0 | Plan comparison, CTAs | 2-3 days |
| Upgrade/Downgrade Flow | P0 | Self-service plan changes | 3-4 days |
| Billing History | P1 | Invoice access, payment history | 2 days |
| Trial Period (14 days) | P1 | Free trial with credit card | 2 days |
| Cancellation Flow | P1 | Retention offers, feedback collection | 2 days |

#### Pricing Strategy

| Plan | Price | Features |
|------|-------|----------|
| **Free** | $0 | Basic tools, 5 ingredient lookups/day, community access |
| **Pro** | $49/month | Full database, unlimited lookups, PDF reports, saved searches |
| **Team** | $99/month | Pro + 3 seats, shared workspace, priority support |
| **Enterprise** | Custom | Team + API access, custom integrations, dedicated support |

#### Technical Requirements
```
- Stripe SDK integration
- Webhook handlers for subscription events
- Database schema for subscription status
- Feature flagging based on subscription tier
- Proration handling for plan changes
- Tax calculation (Stripe Tax or TaxJar)
```

---

### 2.3 PDF REPORT GENERATION

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Ingredient Report PDF | P0 | Single ingredient with all jurisdiction data | 4-5 days |
| Formulation Report PDF | P0 | Multi-ingredient compliance summary | 1 week |
| Branded Report Templates | P1 | User's company branding on reports | 3-4 days |
| Report History | P1 | Access previously generated reports | 2 days |
| Bulk Report Generation | P2 | Generate multiple reports at once | 3-4 days |

#### PDF Report Contents
```
INGREDIENT COMPLIANCE REPORT
============================
Generated: [Date]
Report ID: [Unique ID]

INGREDIENT OVERVIEW
- INCI Name
- CAS Number
- EC Number
- Functions

REGULATORY STATUS BY JURISDICTION
- EU: [Status, limits, citations]
- USA: [Status, limits, citations]
- China: [Status, limits, citations]
- [etc.]

SAFETY CONCERNS
- Allergen status
- CMR classification
- Endocrine disruption data
- Environmental concerns

REGULATORY HISTORY
- Timeline of changes

RECOMMENDED ALTERNATIVES
- If restricted/banned

CITATIONS
- Full source list
```

#### Technical Requirements
```
- PDF generation library (Puppeteer or wkhtmltopdf for quality)
- Report template system
- Image/logo upload for branding
- PDF storage (S3 or similar)
- Report versioning
```

---

### 2.4 MULTI-JURISDICTION COMPLIANCE CHECK

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Formulation Input | P0 | Input full ingredient list with concentrations | 4-5 days |
| Multi-Market Analysis | P0 | Check against 10+ jurisdictions simultaneously | 1 week |
| Compliance Score | P0 | Overall formulation risk score | 3-4 days |
| Issue Flagging | P0 | Highlight specific compliance issues | 3-4 days |
| Remediation Suggestions | P1 | Recommended fixes for issues | 1 week |
| Save Formulations | P1 | Store and revisit formulations | 3-4 days |

#### Compliance Check Logic
```
For each ingredient in formulation:
  For each target jurisdiction:
    1. Check if ingredient is banned
    2. Check if ingredient is restricted
    3. Check concentration limits
    4. Check product type restrictions
    5. Check labeling requirements
    6. Flag any issues found

Generate:
  - Overall compliance status per jurisdiction
  - List of blocking issues
  - List of warnings
  - Remediation suggestions
```

---

### 2.5 WARNING LETTER MONITORING

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| FDA Warning Letter Feed | P0 | Aggregated warning letter summaries | 1 week |
| Alert Notifications | P0 | Email when relevant warning issued | 3-4 days |
| Search Warning Letters | P1 | Search by company, issue type, date | 3-4 days |
| Trend Analysis | P2 | Track common violation types | 1 week |

#### Data Sources
- FDA Warning Letters: https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/compliance-actions-and-activities/warning-letters
- EU RAPEX alerts
- State enforcement actions

#### Technical Requirements
```
- Web scraping or RSS monitoring
- Alert matching algorithm
- Email notification system
- Warning letter database
```

---

### 2.6 DEADLINE TRACKING DASHBOARD

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Personalized Deadline View | P0 | Filter by markets user cares about | 3-4 days |
| Email Reminders | P0 | Configurable reminder schedule | 3-4 days |
| Calendar Export | P1 | Export to Google/Outlook calendar | 2 days |
| Team Deadline Sharing | P2 | Share deadline views with team | 3 days |

---

### 2.7 DATABASE EXPANSION (15,000 Ingredients)

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Grow to 15,000 Ingredients | P0 | Continue 200+/day acquisition | Ongoing |
| Jurisdiction-Specific Views | P1 | Filter by "legal in EU", "banned in China" | 3-4 days |
| Regulatory History/Timeline | P1 | Change history per ingredient | 4-5 days |
| Data Quality Scoring | P2 | Confidence score per data point | 3-4 days |

---

### 2.8 PHASE 2 TECHNICAL ARCHITECTURE

```
                    ┌─────────────────────────────────────┐
                    │           FRONTEND                   │
                    │     (Static Site + SPA hybrid)       │
                    │         Netlify / Vercel             │
                    └──────────────┬──────────────────────┘
                                   │
                                   │ HTTPS
                                   ▼
                    ┌─────────────────────────────────────┐
                    │           API LAYER                  │
                    │     (Node.js / Python FastAPI)       │
                    │      Serverless Functions or         │
                    │         Dedicated Server             │
                    └──────────────┬──────────────────────┘
                                   │
           ┌───────────────────────┼───────────────────────┐
           │                       │                       │
           ▼                       ▼                       ▼
   ┌───────────────┐    ┌───────────────┐    ┌───────────────┐
   │   DATABASE    │    │   AUTH        │    │   PAYMENTS    │
   │  PostgreSQL   │    │  Supabase/    │    │   Stripe      │
   │  (Supabase)   │    │  Auth0        │    │               │
   └───────────────┘    └───────────────┘    └───────────────┘
           │
           ▼
   ┌───────────────┐    ┌───────────────┐    ┌───────────────┐
   │   STORAGE     │    │   EMAIL       │    │   PDF GEN     │
   │   S3/R2       │    │  SendGrid/    │    │  Puppeteer/   │
   │               │    │  ConvertKit   │    │  wkhtmltopdf  │
   └───────────────┘    └───────────────┘    └───────────────┘
```

#### Database Schema (Phase 2)

```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    company_name VARCHAR(255),
    subscription_tier VARCHAR(50) DEFAULT 'free',
    stripe_customer_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP,
    preferences JSONB DEFAULT '{}'
);

-- Subscriptions table
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    stripe_subscription_id VARCHAR(255),
    plan VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    current_period_start TIMESTAMP,
    current_period_end TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Saved formulations
CREATE TABLE formulations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    name VARCHAR(255) NOT NULL,
    ingredients JSONB NOT NULL,
    target_markets TEXT[],
    last_checked TIMESTAMP,
    compliance_status JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Reports generated
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    report_type VARCHAR(50) NOT NULL,
    input_data JSONB NOT NULL,
    pdf_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Ingredients (enhanced)
CREATE TABLE ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    inci_name VARCHAR(500) NOT NULL,
    cas_number VARCHAR(50),
    ec_number VARCHAR(50),
    common_names TEXT[],
    functions TEXT[],
    category VARCHAR(100),
    concerns JSONB DEFAULT '{}',
    regulatory_data JSONB DEFAULT '{}',
    alternatives UUID[],
    citations JSONB DEFAULT '[]',
    data_quality_score INTEGER DEFAULT 50,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Regulatory history
CREATE TABLE regulatory_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ingredient_id UUID REFERENCES ingredients(id),
    jurisdiction VARCHAR(50) NOT NULL,
    action_date DATE NOT NULL,
    action_type VARCHAR(100) NOT NULL,
    description TEXT,
    source_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Warning letters
CREATE TABLE warning_letters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source VARCHAR(50) NOT NULL,
    company_name VARCHAR(255),
    issue_date DATE,
    violation_types TEXT[],
    summary TEXT,
    full_text TEXT,
    source_url VARCHAR(500) UNIQUE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- User alerts
CREATE TABLE user_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    alert_type VARCHAR(50) NOT NULL,
    criteria JSONB NOT NULL,
    enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

### 2.9 PHASE 2 RESOURCE NEEDS

| Resource | Hours/Week | Duration | Notes |
|----------|------------|----------|-------|
| Backend Development | 25-30 hrs | 12 weeks | Auth, API, database |
| Frontend Development | 15-20 hrs | 12 weeks | Dashboard, tools |
| Data Entry | 10-14 hrs | Ongoing | Continue ingredient growth |
| DevOps | 5-8 hrs | 12 weeks | Infrastructure, deployment |
| Customer Support | 5-10 hrs | Starting week 8 | Beta users, launch support |

#### Estimated Costs
| Item | Cost | Notes |
|------|------|-------|
| Supabase | $25-50/month | Database + auth |
| Vercel/Railway | $20-50/month | Backend hosting |
| Stripe | 2.9% + 30c per transaction | Payment processing |
| SendGrid | $0-20/month | Transactional email |
| PDF Generation | $0-20/month | Serverless function costs |
| **Total Q2** | **$65-160/month** | Before revenue |

---

### 2.10 PHASE 2 SUCCESS METRICS

| Metric | Target | Measurement |
|--------|--------|-------------|
| Paying Customers | 50 by end of Q2 | Stripe dashboard |
| MRR | $2,000+ | Stripe MRR |
| Free to Paid Conversion | 5% | Analytics |
| Churn Rate | <10% monthly | Stripe |
| Customer Satisfaction | 4.5/5 | NPS survey |
| Support Response Time | <24 hours | Help desk |

---

### 2.11 PHASE 2 RISKS

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Technical complexity delays launch | High | High | Start with MVP features, iterate |
| Low conversion to paid | Medium | High | Validate pricing with beta users |
| Payment integration issues | Medium | Medium | Use Stripe's well-tested systems |
| Data accuracy complaints | Medium | High | Robust QA, clear disclaimers |
| Competitor launches paid tier | Medium | Medium | Differentiate on depth and accuracy |
| Security breach | Low | Critical | Security audit, best practices |

---

## PHASE 3: SCALE

### Timeline: Q3-Q4 2026 (July - December 2026)

### Milestone Summary
- **Goal:** Enterprise features and market expansion
- **Theme:** "Enterprise Ready"
- **Target Users:** Larger brands, contract manufacturers, regulatory agencies

---

### 3.1 ENTERPRISE FEATURES

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| API Access | P0 | RESTful API for programmatic access | 2-3 weeks |
| White-Label Reports | P0 | Custom branding, remove Roots by Benda branding | 1 week |
| Custom Data Exports | P1 | CSV, Excel, JSON exports | 1 week |
| Bulk Ingredient Checking | P1 | Upload CSV of 100+ ingredients | 1 week |
| Team Accounts | P1 | Multi-user organization accounts | 2 weeks |
| Role-Based Access Control | P2 | Admin, editor, viewer roles | 1 week |
| Audit Logs | P2 | Track user actions for compliance | 1 week |
| SSO Integration | P2 | SAML/OAuth for enterprise auth | 2 weeks |

#### API Design

```yaml
# OpenAPI 3.0 Specification (excerpt)

paths:
  /api/v1/ingredients:
    get:
      summary: Search ingredients
      parameters:
        - name: q
          in: query
          description: Search query
        - name: jurisdiction
          in: query
          description: Filter by jurisdiction status
        - name: concern
          in: query
          description: Filter by concern (allergen, banned, etc.)
      responses:
        200:
          description: Array of ingredients

  /api/v1/ingredients/{id}:
    get:
      summary: Get ingredient by ID
      responses:
        200:
          description: Full ingredient details

  /api/v1/compliance/check:
    post:
      summary: Check formulation compliance
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                ingredients:
                  type: array
                  items:
                    type: object
                    properties:
                      inci_name: string
                      concentration: number
                jurisdictions:
                  type: array
                  items:
                    type: string
      responses:
        200:
          description: Compliance report

  /api/v1/reports/generate:
    post:
      summary: Generate PDF report
      responses:
        200:
          description: Report URL and metadata
```

#### API Rate Limits

| Plan | Requests/Month | Rate Limit |
|------|----------------|------------|
| Pro | 1,000 | 10/minute |
| Team | 5,000 | 30/minute |
| Enterprise | 50,000+ | Custom |

---

### 3.2 DATABASE EXPANSION (30,000 Ingredients)

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Grow to 30,000 Ingredients | P0 | Scale data acquisition | Ongoing |
| Formulation Compliance Checker | P0 | Full formulation analysis | 2-3 weeks |
| Claim Library | P1 | Approved claims with alternatives | 2 weeks |
| Formulation Templates | P2 | Pre-built compliant formulation starters | 2 weeks |

#### Claim Library Structure
```json
{
  "claim": {
    "id": "string",
    "original_claim": "Prevents aging",
    "status_by_jurisdiction": {
      "EU": {
        "status": "prohibited",
        "reason": "Drug claim",
        "alternative": "Helps reduce appearance of fine lines"
      },
      "USA": {
        "status": "prohibited",
        "reason": "Drug claim (21 CFR 201)",
        "alternative": "Moisturizes to help skin look younger"
      }
    },
    "safe_alternatives": [
      "Helps reduce the appearance of fine lines",
      "Supports skin's natural renewal process",
      "For youthful-looking skin"
    ],
    "category": "anti-aging",
    "risk_level": "high"
  }
}
```

---

### 3.3 MARKET EXPANSION

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Add 5 New Jurisdictions | P0 | Japan, Australia, India, Brazil, ASEAN | 4-6 weeks total |
| Real-Time Regulatory Alerts | P1 | Push notifications for changes | 2 weeks |
| PLM System Integration | P2 | Connect with formulation software | 4-6 weeks |

#### New Jurisdiction Priorities

| Jurisdiction | Priority | Rationale | Data Complexity |
|--------------|----------|-----------|-----------------|
| Japan (PMDA) | P0 | Large market, complex regulations | High |
| Australia (NICNAS) | P0 | Easy entry for US/EU brands | Medium |
| India (CDSCO) | P1 | Growing market, new regulations | Medium |
| Brazil (ANVISA) | P1 | Largest LATAM market | High |
| ASEAN | P2 | Harmonized but fragmented | Medium |

#### PLM Integration Options
- Cosmetic formulation software (Cosmetri, FormulationPro)
- Generic PLM systems (SAP, Oracle, PTC)
- Custom API integrations

---

### 3.4 PHASE 3 TECHNICAL ARCHITECTURE UPDATES

```
                    ┌─────────────────────────────────────┐
                    │           CDN / WAF                  │
                    │     Cloudflare / AWS CloudFront      │
                    └──────────────┬──────────────────────┘
                                   │
                    ┌──────────────┴──────────────────────┐
                    │                                      │
           ┌────────┴────────┐              ┌─────────────┴────────┐
           │   WEB APP       │              │      API GATEWAY     │
           │   Next.js       │              │   (Kong / AWS API)   │
           └────────┬────────┘              └─────────────┬────────┘
                    │                                     │
                    │                        ┌────────────┼────────────┐
                    │                        │            │            │
                    ▼                        ▼            ▼            ▼
           ┌───────────────┐         ┌──────────┐  ┌──────────┐  ┌──────────┐
           │   MAIN API    │         │ AUTH SVC │  │COMPLIANCE│  │  REPORT  │
           │   (Monolith   │         │          │  │   SVC    │  │   SVC    │
           │   or Modular) │         └──────────┘  └──────────┘  └──────────┘
           └───────┬───────┘
                   │
      ┌────────────┼────────────┬────────────────┐
      │            │            │                │
      ▼            ▼            ▼                ▼
┌──────────┐ ┌──────────┐ ┌──────────┐    ┌──────────┐
│ Primary  │ │ Read     │ │ Redis    │    │ Search   │
│ Database │ │ Replica  │ │ Cache    │    │ Elastic/ │
│PostgreSQL│ │          │ │          │    │ Algolia  │
└──────────┘ └──────────┘ └──────────┘    └──────────┘
```

---

### 3.5 PHASE 3 RESOURCE NEEDS

| Resource | Hours/Week | Duration | Notes |
|----------|------------|----------|-------|
| Senior Backend Developer | 30-40 hrs | 26 weeks | API, enterprise features |
| Frontend Developer | 20-25 hrs | 26 weeks | Dashboard, team features |
| Data Engineer | 15-20 hrs | 26 weeks | Data pipeline, quality |
| DevOps Engineer | 10-15 hrs | 26 weeks | Scaling, monitoring |
| Customer Success | 10-15 hrs | 26 weeks | Enterprise onboarding |
| Sales/BD | 10-15 hrs | 26 weeks | Enterprise deals |

#### Estimated Costs
| Item | Cost | Notes |
|------|------|-------|
| Infrastructure | $300-500/month | Scaled hosting |
| Search Service | $50-200/month | Algolia or Elasticsearch |
| Monitoring | $50-100/month | Datadog, New Relic |
| Support Tools | $50-100/month | Intercom, Zendesk |
| API Gateway | $50-100/month | Kong, AWS |
| **Total Q3-Q4** | **$500-1000/month** | |

---

### 3.6 PHASE 3 SUCCESS METRICS

| Metric | Target | Measurement |
|--------|--------|-------------|
| Total Paying Customers | 500 | Stripe |
| Enterprise Customers | 10 | CRM |
| MRR | $25,000 | Stripe |
| API Calls/Month | 100,000 | API Gateway |
| Database Ingredients | 30,000 | Database count |
| Net Revenue Retention | 110%+ | Finance |

---

### 3.7 PHASE 3 RISKS

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Enterprise sales cycle length | High | Medium | Start outreach early, offer pilots |
| API abuse | Medium | Medium | Rate limiting, monitoring |
| Data accuracy at scale | Medium | High | Automated QA, user feedback loops |
| Infrastructure costs | Medium | Medium | Optimize queries, caching |
| Key person dependency | High | High | Documentation, knowledge sharing |

---

## PHASE 4: PLATFORM

### Timeline: 2027

### Milestone Summary
- **Goal:** Become the industry standard platform
- **Theme:** "Regulatory Operating System"
- **Target Users:** Enterprise clients, regulatory ecosystem

---

### 4.1 MOBILE APPLICATION

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| iOS App | P0 | Native or React Native app | 8-12 weeks |
| Android App | P0 | Native or React Native app | 8-12 weeks |
| Offline Mode | P1 | Cache key data for offline access | 2-3 weeks |
| Push Notifications | P1 | Deadline and alert notifications | 1-2 weeks |
| Barcode Scanner | P2 | Scan products to check ingredients | 2-3 weeks |

#### Mobile App Feature Set
```
MOBILE MVP FEATURES
===================
- Ingredient search and lookup
- Formulation compliance check
- Saved formulations sync
- Deadline notifications
- Warning letter alerts
- Quick report generation
- Offline ingredient cache (top 5000)

MOBILE V2 FEATURES
==================
- Camera-based ingredient list scanning (OCR)
- Product barcode lookup
- Team collaboration features
- Voice search
```

---

### 4.2 BROWSER EXTENSION

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Chrome Extension | P0 | Check ingredients on any webpage | 4-6 weeks |
| Firefox Extension | P1 | Cross-browser support | 2-3 weeks |
| Highlight Risky Ingredients | P0 | Visual overlay on ingredient lists | Included |
| Quick Compliance Check | P1 | Popup with compliance summary | Included |
| Integration with Web App | P0 | Sync with user account | 1 week |

#### Browser Extension Use Cases
```
1. COMPETITOR ANALYSIS
   - Visit competitor product page
   - Extension highlights all ingredients
   - Shows compliance status per jurisdiction
   - Flags potential issues

2. SUPPLIER EVALUATION
   - Check supplier ingredient lists
   - Quick compliance verification
   - Save to formulation library

3. REGULATORY RESEARCH
   - Highlight ingredients in regulatory documents
   - Quick lookup from any webpage
```

---

### 4.3 AI REGULATORY ASSISTANT

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Chat Interface | P0 | Natural language regulatory queries | 4-6 weeks |
| RAG System | P0 | Retrieval from regulatory knowledge base | 4-6 weeks |
| Citation Requirement | P0 | All answers must have sources | Included |
| Formulation Suggestions | P1 | AI-powered reformulation advice | 2-3 weeks |
| Regulatory Document Analysis | P2 | Upload and analyze documents | 4-6 weeks |

#### AI System Architecture
```
USER QUERY
    │
    ▼
┌─────────────────────────────────────────────────┐
│              QUERY PROCESSING                    │
│  - Intent classification                         │
│  - Entity extraction (ingredients, jurisdictions)│
│  - Query expansion                               │
└────────────────────┬────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────┐
│         RETRIEVAL AUGMENTED GENERATION          │
│                                                  │
│  ┌───────────────┐    ┌───────────────┐         │
│  │   VECTOR DB   │    │  STRUCTURED   │         │
│  │  (Regulatory  │    │   DATABASE    │         │
│  │   Documents)  │    │ (Ingredients) │         │
│  └───────┬───────┘    └───────┬───────┘         │
│          │                    │                  │
│          └────────┬───────────┘                  │
│                   │                              │
│                   ▼                              │
│          ┌───────────────┐                      │
│          │   CONTEXT     │                      │
│          │   ASSEMBLY    │                      │
│          └───────┬───────┘                      │
│                  │                               │
│                  ▼                               │
│          ┌───────────────┐                      │
│          │  LLM (Claude/ │                      │
│          │   GPT-4)      │                      │
│          └───────┬───────┘                      │
│                  │                               │
│                  ▼                               │
│          ┌───────────────┐                      │
│          │  RESPONSE +   │                      │
│          │  CITATIONS    │                      │
│          └───────────────┘                      │
└─────────────────────────────────────────────────┘
```

#### AI Safety Guardrails
```
1. CITATION REQUIREMENT
   - Every factual claim must have a source
   - Display: "Based on [Source], [Date]"

2. UNCERTAINTY ACKNOWLEDGMENT
   - "I'm not certain about..." for low confidence
   - "This may have changed since..." for older data

3. DISCLAIMER
   - "This is informational only, not legal advice"
   - "Consult a regulatory professional for..."

4. HUMAN ESCALATION
   - Complex queries flagged for human review
   - Option to contact human support
```

---

### 4.4 MARKETPLACE FOR REGULATORY SERVICES

| Feature | Priority | Description | Est. Effort |
|---------|----------|-------------|-------------|
| Service Provider Directory | P0 | List of verified regulatory consultants | 4-6 weeks |
| Service Request System | P1 | Submit requests, get quotes | 4-6 weeks |
| Reviews and Ratings | P1 | User reviews of service providers | 2-3 weeks |
| Payment Processing | P2 | Facilitate transactions (commission) | 4-6 weeks |
| Certification Program | P2 | Verified expert badges | 2-3 weeks |

#### Marketplace Categories
```
SERVICE CATEGORIES
==================
1. Regulatory Consulting
   - Product classification
   - Registration assistance
   - Compliance audits

2. Testing Services
   - Stability testing
   - Preservative efficacy
   - Safety assessment

3. Documentation
   - PIF preparation
   - CPSR writing
   - Label review

4. Market Entry
   - Country-specific registration
   - Responsible Person services
   - Import/export compliance
```

---

### 4.5 PHASE 4 RESOURCE NEEDS

| Resource | Monthly Cost | Notes |
|----------|--------------|-------|
| Engineering Team (5-7 people) | $50,000-80,000 | Full-time employees |
| AI/ML Infrastructure | $2,000-5,000/month | GPU compute, embeddings |
| Mobile Development | $10,000-15,000/month | If outsourced |
| Legal/Compliance | $2,000-5,000/month | Platform legal review |
| Marketing | $5,000-10,000/month | Growth, PR |
| **Total Monthly** | **$70,000-115,000** | |

---

### 4.6 PHASE 4 SUCCESS METRICS

| Metric | Target | Measurement |
|--------|--------|-------------|
| ARR | $1M+ | Finance |
| Total Users | 10,000+ | Database |
| Mobile App Downloads | 5,000+ | App Store |
| Extension Installs | 2,000+ | Chrome Web Store |
| AI Queries/Day | 1,000+ | Analytics |
| Marketplace GMV | $50,000/month | Payment system |

---

## SECURITY CONSIDERATIONS

### Authentication & Access Control
```
REQUIREMENTS
============
- MFA for all paid accounts
- SSO integration for enterprise
- Session timeout (30 min inactive)
- IP allowlisting option
- API key rotation
- Audit logging

IMPLEMENTATION
==============
- bcrypt for password hashing (cost factor 12+)
- JWT with short expiry (15 min) + refresh tokens
- Rate limiting on auth endpoints
- Brute force protection (lockout after 5 failures)
```

### Data Protection
```
DATA AT REST
============
- Database encryption (AES-256)
- Encrypted backups
- PII minimization

DATA IN TRANSIT
===============
- TLS 1.3 minimum
- Certificate pinning for mobile
- HSTS enforcement

DATA RETENTION
==============
- User data: Until account deletion + 30 days
- Reports: 2 years
- Logs: 90 days
- Backups: 30 days
```

### Compliance
```
GDPR COMPLIANCE
===============
- Privacy policy
- Cookie consent
- Data export (right to portability)
- Data deletion (right to erasure)
- DPA for processors
- Data breach notification process

SOC 2 CONSIDERATIONS (Phase 3+)
===============================
- Access controls
- Change management
- Incident response
- Vendor management
- Risk assessment
```

### Security Monitoring
```
TOOLS
=====
- Web Application Firewall (Cloudflare)
- Vulnerability scanning (Snyk, Dependabot)
- Penetration testing (annual)
- Bug bounty program (Phase 3+)
- SIEM/logging (Datadog, CloudWatch)
```

---

## INTEGRATION POINTS

### Current Integrations (Phase 1)
| Integration | Purpose | Priority |
|-------------|---------|----------|
| Google Analytics 4 | Usage tracking | P0 |
| ConvertKit/Mailchimp | Email marketing | P0 |
| Netlify | Hosting, forms | P0 |

### Phase 2 Integrations
| Integration | Purpose | Priority |
|-------------|---------|----------|
| Stripe | Payments | P0 |
| Supabase | Auth, database | P0 |
| SendGrid | Transactional email | P0 |
| Intercom | Customer support | P1 |

### Phase 3 Integrations
| Integration | Purpose | Priority |
|-------------|---------|----------|
| Slack | Notifications, alerts | P1 |
| Zapier | Automation | P2 |
| PLM Systems | Data sync | P2 |
| ERP Systems | Enterprise integration | P2 |

### Phase 4 Integrations
| Integration | Purpose | Priority |
|-------------|---------|----------|
| OpenAI/Anthropic | AI assistant | P0 |
| Pinecone/Weaviate | Vector search | P0 |
| App Store/Play Store | Mobile distribution | P0 |
| Chrome Web Store | Extension distribution | P0 |

---

## APPENDIX A: TECHNOLOGY STACK RECOMMENDATIONS

### Frontend
| Phase | Recommendation | Rationale |
|-------|----------------|-----------|
| 1 | HTML/CSS/JS (current) | Simple, working |
| 2 | Next.js or Astro | Better DX, SSR option |
| 3-4 | Next.js | Full-featured, scalable |

### Backend
| Phase | Recommendation | Rationale |
|-------|----------------|-----------|
| 1 | Serverless (Netlify Functions) | Low cost, simple |
| 2 | Supabase Edge Functions + Node.js | Cost-effective, integrated |
| 3-4 | Node.js/Python on Railway/Render | More control, scalability |

### Database
| Phase | Recommendation | Rationale |
|-------|----------------|-----------|
| 1 | JSON files (current) | Simple, no cost |
| 2 | Supabase (PostgreSQL) | Free tier, auth included |
| 3-4 | Managed PostgreSQL + Redis | Performance, reliability |

### Search
| Phase | Recommendation | Rationale |
|-------|----------------|-----------|
| 1 | Lunr.js (client-side) | Free, simple |
| 2 | Algolia | Great UX, free tier |
| 3-4 | Elasticsearch/Meilisearch | Full control, cost |

---

## APPENDIX B: COMPETITIVE LANDSCAPE

### Direct Competitors
| Competitor | Strengths | Weaknesses | Our Differentiation |
|------------|-----------|------------|---------------------|
| ChemForward | Ingredient database | B2B focus, expensive | Consumer + B2B, affordable |
| Cosmetics Info | EU focus | Limited jurisdictions | Multi-jurisdiction |
| EWG Skin Deep | Consumer awareness | No regulatory data | Professional-grade data |
| Paula's Choice | Content quality | No tools | Interactive tools |

### Indirect Competitors
- Regulatory consultants (manual, expensive)
- In-house regulatory teams (enterprise only)
- Generic search (Google, inconsistent quality)

### Competitive Moat Strategy
1. **Data depth**: 100,000+ ingredients with full regulatory data
2. **Multi-jurisdiction**: 15+ markets in one place
3. **Citation quality**: Every data point sourced
4. **Tool ecosystem**: Free tools create lock-in
5. **AI advantage**: RAG system trained on proprietary data

---

## APPENDIX C: KEY MILESTONES SUMMARY

| Date | Milestone | Phase |
|------|-----------|-------|
| Mar 2026 | 5,000 ingredients | 1 |
| Mar 2026 | 2,500 email subscribers | 1 |
| Apr 2026 | Paid tier launch | 2 |
| Jun 2026 | 50 paying customers | 2 |
| Jun 2026 | 15,000 ingredients | 2 |
| Sep 2026 | API launch | 3 |
| Dec 2026 | 500 customers, $25K MRR | 3 |
| Dec 2026 | 30,000 ingredients | 3 |
| Q2 2027 | Mobile app launch | 4 |
| Q3 2027 | AI assistant launch | 4 |
| Q4 2027 | $1M ARR | 4 |

---

## DOCUMENT HISTORY

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Feb 3, 2026 | Roots Team | Initial roadmap |

---

*This roadmap is a living document and will be updated quarterly based on market feedback, technical learnings, and business priorities.*

**Next Review Date:** April 1, 2026
