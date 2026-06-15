# Harshil Patel

**Full-Stack Product Engineer** · Toronto, ON

I build and ship products from zero to production and stay with them through real-world deployment. My work spans data platforms, customer-facing SaaS applications, enterprise integrations, and interactive data visualization. I care about building things that solve real problems for real users and hold up as they scale.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-techhp-0A66C2?style=flat&logo=linkedin)](https://linkedin.com/in/techhp)
[![GitHub](https://img.shields.io/badge/GitHub-harshil4076-181717?style=flat&logo=github)](https://github.com/harshil4076)
[![Email](https://img.shields.io/badge/Email-harshil4076%40gmail.com-EA4335?style=flat&logo=gmail)](mailto:harshil4076@gmail.com)

---

## Projects

### 1. Data Catalog Platform

A platform that maps all data sources in an organization and gives users a way to search, explore, and edit metadata with interactive graph visualization.

**Problem:** Enterprise teams had no unified way to discover what data existed across the organization, understand relationships between data sources, or trace data lineage.

**What I built:**
- Graph-based data architecture using Neo4j to model data source nodes, properties, and relationships
- Interactive canvas visualization using Cytoscape.js where users create nodes, map relationships, and explore data lineage with pan/zoom, custom styling, and event handling
- GraphQL API layer with Apollo Server for querying and mutating the data graph
- Forms and workflows for adding properties and relationships to nodes, persisted via Apollo Client and GraphQL mutations
- Replaced a paid visualization library, saving ~$20,000/year

**Technical decisions:**
- Chose Neo4j over relational databases because the core domain is relationships between data sources — graph queries (traversals, shortest path, pattern matching) are orders of magnitude faster than SQL joins for this use case
- Used `useEffect` to transform input arrays for the Cytoscape canvas element after each form submission, keeping the visualization in sync with the data layer
- Built the UI iteratively based on CEO feedback — started with requirements docs, created mockups, incorporated design feedback, then implemented component by component

**Stack:** React · TypeScript · GraphQL · Apollo Client · Neo4j · Cytoscape.js · Node.js · Material-UI

📁 [Project details →](./projects/data-catalog.md)

---

### 2. Data Product Registry

A multi-tenant SaaS application for managing Data Product Lifecycle across enterprise data teams, with secure authentication, role-based access control, and automated onboarding.

**Problem:** Data teams lacked a centralized platform to create, version, govern, and manage data products. There was no standardized lifecycle management and no secure multi-tenant access control.

**What I built:**
- Full-stack SaaS application with 50+ reusable components across 20+ routes
- Multi-tenant authentication system using Auth0 (OIDC) with JWT and custom GraphQL directives for role-based access control
- Organization-based user onboarding flow: admin creates org → invites users via email (AWS SES) → users complete registration via link → JWT session management with protected routes
- Atomic transactions across Auth0 and Neo4j using try-catch rollback patterns to prevent data duplication
- Shared component library (design system) with consistent props APIs, theming tokens, and documentation — used in 70% of new feature development
- GraphQL API with TypeScript generics for type-safe hooks that catch data contract mismatches at compile time
- Graph visualization for data search, exploration, and lineage views

**Technical decisions:**
- Chose a multi-tenant architecture where users belong to an organization after discovery calls revealed that enterprise customers need org-level isolation with admin-controlled access
- Implemented atomic write operations across Auth0 and Neo4j — if either write fails, the other is reverted. This prevents orphaned records (user exists in Auth0 but not in the database, or vice versa)
- Used Remix for the frontend with server-side session management and protected route guards that redirect unauthenticated users to the login page
- Built the auth system to be extensible — designed it so organizations could later integrate their own Active Directory for bulk user invitations

**Stack:** React · Remix · TypeScript · GraphQL · Apollo Server · Apollo Client · Neo4j · Auth0 · JWT · AWS SES · Tailwind CSS

📁 [Project details →](./projects/data-product-registry.md)

---

### 3. Inspection Application

A production application used by the municipal public works team for field inspections, with interactive mapping and full-stack architecture.

**Problem:** The public works team relied on manual, paper-based processes for field inspections with no centralized digital system for data capture, mapping, or reporting.

**What I built:**
- React frontend with complex state management using hooks and Context API for multi-step form workflows
- SQL database backend with GIS map service layer for spatial data
- REST API endpoints with full CRUD operations
- Interactive map interface for location-based inspection data
- Deployed on Microsoft Server infrastructure

**Stack:** React · SQL · GIS Map Layer · REST APIs · Microsoft Server

📁 [Project details →](./projects/inspection-app.md)

---

### 4. Enterprise Integration Services

Integration services connecting the municipal ERP with multiple operational systems, automating data flows across departments.

**Problem:** Departments were manually reconciling data between the ERP and operational systems like CRM and Parking Enforcement, leading to errors, delays, and duplicated effort.

**What I built:**
- API-based extraction and transformation pipelines between the ERP and CRM, Parking Enforcement, and other operational systems
- Authentication handling, error management, and retry logic for reliable data synchronization
- Automated data flows that eliminated manual reconciliation processes across departments

**Stack:** REST APIs · SQL · Microsoft Server · Power Automate

📁 [Project details →](./projects/enterprise-integrations.md)

---

### 5. CI/CD & Cloud Infrastructure

Containerization and deployment infrastructure for the Polyseam platform, enabling daily production deployments across multiple cloud providers.

**Problem:** The team had no automated deployment pipeline. Shipping changes to test and production required manual intervention, slowing down iteration speed and introducing human error.

**What I built:**
- Dockerfiles for containerizing frontend and backend services
- GitHub Actions workflows triggered on PR merge: build Docker image → push to GitHub Container Registry → release Helm chart version
- Helm charts with templated values files for test and production Kubernetes environments
- Multi-cloud deployment across AWS, Azure, and GCP using an internal CLI tool
- Discovered and fixed critical bugs in the internal CLI tool during multi-cloud deployment testing
- Extensive deployment documentation and inline code comments

**Technical decisions:**
- Chose GitHub Actions over Jenkins/CircleCI for CI/CD because the codebase was already on GitHub and Actions provided native container registry integration with minimal configuration
- Created separate Helm values files for test and production environments rather than using environment variables, making deployments declarative and auditable
- Documented everything extensively — the goal was that any developer joining the team could understand the full deployment pipeline from the docs alone

**Stack:** Docker · Kubernetes · Helm · GitHub Actions · AWS · Azure · GCP

📁 [Project details →](./projects/cicd-infrastructure.md)

---

## Technical Stack

```
Frontend        React · Remix · Next.js · TypeScript · Tailwind CSS · SASS · Material-UI · HTML5
Backend         Node.js · Express · GraphQL · Apollo Server · REST APIs · .NET Core
Databases       Neo4j (Graph) · MongoDB · SQL Server · PostgreSQL
Cloud           AWS · Azure · GCP · Docker · Kubernetes · Helm · Terraform
CI/CD           GitHub Actions · Container Registries · Daily Production Deployments
Auth            JWT · OAuth2/OIDC (Auth0) · RBAC · Session Management
Testing         Jest · React Testing Library · TDD/BDD · 100+ unit tests
Visualization   Cytoscape.js · Power BI · Canvas APIs
```

---

## How I Work

- **Zero to production:** I've built multiple products from scratch and shipped them to real users. I don't just write code — I own the full lifecycle from requirements through deployment and production support.
- **Technical problem solver:** I find solutions even when I don't know the answer upfront. Whether that's reading docs, digging through Stack Overflow, reaching out to communities on Slack/Discord, or opening GitHub issues.
- **Iterative builder:** I've learned that it takes a couple of iterations to build the thing you actually want, and that's okay. I start with an MVP, get feedback, and refine.
- **Knowledge sharer:** I've mentored 10+ engineers and led 10+ knowledge-sharing sessions. I believe teams get better when everyone teaches and learns.

---

## Contact

- **Email:** harshil4076@gmail.com
- **LinkedIn:** [linkedin.com/in/techhp](https://linkedin.com/in/techhp)
- **GitHub:** [github.com/harshil4076](https://github.com/harshil4076)
