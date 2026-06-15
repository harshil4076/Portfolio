# Harshil Patel

**Full-Stack Product Engineer** · Toronto, ON

I take products from idea to production and stay with them through real-world deployment. At Polyseam I built two data platforms from zero, led a $20K/year library migration, designed a multi-tenant auth system, and shipped 44 open-source releases across AWS, GCP, and Azure. I work across the full stack — including the user research, architecture decisions, and engineering standards most developers don't touch.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-techhp-0A66C2?style=flat&logo=linkedin)](https://linkedin.com/in/techhp)
[![GitHub](https://img.shields.io/badge/GitHub-harshil4076-181717?style=flat&logo=github)](https://github.com/harshil4076)
[![Email](https://img.shields.io/badge/Email-harshil4076%40gmail.com-EA4335?style=flat&logo=gmail)](mailto:harshil4076@gmail.com)

---

## Projects

### 1. Data Catalog Platform

**Scope:** Sole frontend engineer. No designer initially — worked directly with the CEO to define requirements and sourced design inspiration independently. When a designer joined later, collaborated to implement the design system.

A platform that maps all data sources in an organization and gives users a way to search, explore, and edit metadata with interactive graph visualization.

**Problem:** Enterprise teams had no unified way to discover what data existed across the organization, understand relationships between data sources, or trace data lineage.

**What I owned:**
- Full frontend from scratch — requirements to production with no designer, no mockups
- Led the migration from a paid graph visualization library to Cytoscape.js, eliminating $20K/year in licensing cost
- Designed the GraphQL schema using the Neo4j GraphQL library and iterated it as requirements evolved
- Set the team's engineering standards: shared component library, Storybook, form validation, theming, testing patterns, and PR review process
- Mentored interns through code reviews, paired sessions, and their first production contributions
- Built the full GraphQL backend: Apollo Server, type definitions, custom resolvers, and business logic

**Key decisions:**
- Chose Neo4j over relational databases because the core domain is relationships — graph traversals are orders of magnitude faster than SQL joins for data lineage queries
- Migrated from ReGraph to Cytoscape.js after evaluating open-source alternatives — same functionality, no licensing cost, active community
- Used React Context over Redux to avoid boilerplate overhead on a product that might pivot; straightforward to replace if requirements changed

**Stack:** React · TypeScript · GraphQL · Apollo Client · Neo4j · Cytoscape.js · Node.js · Material-UI

**Stories:**
- [Building the First Dashboard](./projects/data-catalog.md#building-the-first-dashboard) — Turned the CEO's verbal vision into a working React dashboard with no designer or mockups.
- [Drag and Drop Preferences](./projects/data-catalog.md#drag-and-drop-preferences) — One of the first complex interactive features: drag-and-drop user preference customization.
- [Business Glossary and Mentoring Interns](./projects/data-catalog.md#business-glossary-and-mentoring-interns) — Built the core module while guiding interns through their first production contributions.
- [Lineage View with Cytoscape](./projects/data-catalog.md#lineage-view-with-cytoscape) — Directed graph visualization of data flow: sources, transformations, and destinations.
- [CRUD on the Graph Canvas](./projects/data-catalog.md#crud-on-the-graph-canvas) — Full create, edit, and delete operations directly on the Cytoscape canvas.
- [ReGraph to Cytoscape Migration](./projects/data-catalog.md#regraph-to-cytoscape-migration) — Led the migration from a $20K/year proprietary library to an open-source replacement.
- [GraphQL Schema Design with Neo4j Library](./projects/data-catalog.md#graphql-schema-design-with-neo4j-library) — Designed and iterated the schema as product requirements evolved.
- [Apollo Server Backend Setup](./projects/data-catalog.md#apollo-server-backend-setup) — Full GraphQL service layer: type definitions, resolvers, and custom business logic.
- [Seeding the Database](./projects/data-catalog.md#seeding-the-database) — Seed scripts for realistic Neo4j data used in development and demos.
- [Authentication System Design](./projects/data-catalog.md#authentication-system-design) — Designed the auth system and updated GraphQL type definitions to support it.
- [Shared Components and Storybook](./projects/data-catalog.md#shared-components-and-storybook) — A shared React component library with Storybook documentation and standards.
- [Engineering Standards](./projects/data-catalog.md#engineering-standards) — Set form validation, theming, testing patterns, and the PR review process from scratch.
- [State Management with React Context](./projects/data-catalog.md#state-management-with-react-context) — Centralized state management across multiple views using React Context.
- [Profiling View and Scheduled Jobs](./projects/data-catalog.md#profiling-view-and-scheduled-jobs) — Built the profiling UI and automated scheduling of profiling jobs.
- [Open Source Catalog Research](./projects/data-catalog.md#open-source-catalog-research) — Competitive research on Apache Atlas, DataHub, Amundsen, and others.
- [Gamification Proof of Concept](./projects/data-catalog.md#gamification-proof-of-concept) — Prototyped game mechanics to incentivize data documentation.
- [Project Put on Hold](./projects/data-catalog.md#project-put-on-hold) — What I built, what carried forward, and what I learned when the project was paused.

📁 [Project details →](./projects/data-catalog.md)

---

### 2. Data Product Registry

**Scope:** Full-stack ownership across API, frontend, auth, CI/CD, and cloud infrastructure. 44 releases shipped. Published as open source.

A multi-tenant SaaS application for managing Data Product Lifecycle across enterprise data teams, with secure authentication, role-based access control, and automated user onboarding.

**Problem:** Data teams lacked a centralized platform to create, version, govern, and manage data products. There was no standardized lifecycle management and no secure multi-tenant access control.

**What I owned:**
- Full-stack SaaS application — 50+ reusable components across 20+ routes
- Designed the multi-tenant auth architecture: Auth0 (OIDC) → email invitations via AWS SES → JWT session management → protected routes → role-based access via custom GraphQL directives
- Implemented atomic transactions across Auth0 and Neo4j with try-catch rollback to prevent orphaned records
- Built and maintained the shared component library used in 70% of new feature development
- Conducted user interviews and discovery calls that shaped the product roadmap and ideal customer profile
- Participated in architecture and roadmap decisions directly with the CEO and CTO

**Key decisions:**
- Chose Remix over Next.js for server-side session management — keeping auth logic server-side made route protection simpler and more secure
- Chose multi-tenant org-level isolation after discovery calls revealed enterprise customers need admin-controlled access, not just individual accounts
- Built the auth system extensible from the start — designed so organizations could later integrate Active Directory for bulk user onboarding

**Stack:** React · Remix · TypeScript · GraphQL · Apollo Server · Apollo Client · Neo4j · Auth0 · JWT · AWS SES · Tailwind CSS

**Stories:**
- [Pivot to Data Product Registry](./projects/data-product-registry.md#pivot-to-data-product-registry) — Transitioning from the paused Data Catalog to a Data Mesh-based registry.
- [Tech Stack Decisions](./projects/data-product-registry.md#tech-stack-decisions) — Why Remix, GraphQL Yoga, and Neo4j — the evaluation and tradeoffs.
- [GraphQL Schema Design](./projects/data-product-registry.md#graphql-schema-design) — Type definitions and resolvers modeling data products and their relationships.
- [Data Product CRUD](./projects/data-product-registry.md#data-product-crud) — The full workflow for creating, versioning, and publishing data products.
- [Auto Registration via API](./projects/data-product-registry.md#auto-registration-via-api) — Deployed data products self-register in DPR using API keys.
- [Multi Tenant Auth with Auth0](./projects/data-product-registry.md#multi-tenant-auth-with-auth0) — OIDC auth with org isolation, RBAC, invitations, and atomic transactions.
- [Remix Frontend from Scratch](./projects/data-product-registry.md#remix-frontend-from-scratch) — 20+ routes and 50+ components with SSR and server-side session management.
- [Design System and Theming](./projects/data-product-registry.md#design-system-and-theming) — Tailwind-based component library used in 70% of new feature development.
- [Graph Visualization for DPR](./projects/data-product-registry.md#graph-visualization-for-dpr) — Cytoscape views for exploring and tracing lineage between data products.
- [Containerizing Web and API](./projects/data-product-registry.md#containerizing-web-and-api) — Dockerfiles and separate GitHub Packages images for web and API services.
- [Helm Chart and Kubernetes](./projects/data-product-registry.md#helm-chart-and-kubernetes) — Full-stack K8s deployment with per-environment Helm values files.
- [CNDI Multi Cloud Templates](./projects/data-product-registry.md#cndi-multi-cloud-templates) — One-command AWS, GCP, and Azure deployment via the CNDI CLI.
- [GitHub Actions CI CD](./projects/data-product-registry.md#github-actions-ci-cd) — Automated build, publish, and release pipeline on every merge to main.
- [Open Sourcing DPR](./projects/data-product-registry.md#open-sourcing-dpr) — Published open source with community channels and self-hosting documentation.
- [User Interviews and ICP](./projects/data-product-registry.md#user-interviews-and-icp) — Customer research that shaped the roadmap and ideal customer profile.
- [Data Product Templates](./projects/data-product-registry.md#data-product-templates) — Templates for customers to deploy their own auto-registering data products.
- [Marketing Landing Pages](./projects/data-product-registry.md#marketing-landing-pages) — Product landing pages and contributions to positioning and messaging.
- [Technical Videos](./projects/data-product-registry.md#technical-videos) — Demos and architecture walkthroughs for the open-source community.
- [Technical Tradeoff Discussions](./projects/data-product-registry.md#technical-tradeoff-discussions) — Architecture and roadmap decisions with the CEO and CTO.

📁 [Project details →](./projects/data-product-registry.md)

---

### 3. Inspection Application

**Scope:** Full-stack developer on a live production application used daily by a municipal public works team.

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

**Scope:** Sole developer on integrations connecting the municipal ERP with multiple operational systems across departments.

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

**Scope:** Designed and built the pipeline from scratch. Went from manual deployments to shipping daily across three cloud providers.

Containerization and deployment infrastructure for the Polyseam platform, enabling daily production deployments across multiple cloud providers.

**Problem:** The team had no automated deployment pipeline. Shipping changes to test and production required manual intervention, slowing down iteration speed and introducing human error.

**What I owned:**
- Dockerfiles for containerizing frontend and backend services
- GitHub Actions workflows triggered on PR merge: build Docker image → push to GitHub Container Registry → release Helm chart version
- Helm charts with templated values files for test and production Kubernetes environments
- Multi-cloud deployment across AWS, Azure, and GCP
- Discovered and fixed critical bugs in the internal CLI tool during multi-cloud testing
- Wrote documentation so any new team member could understand and run the full pipeline from scratch

**Key decisions:**
- Chose GitHub Actions over Jenkins or CircleCI — native container registry integration, zero extra tooling to maintain, already on GitHub
- Used separate Helm values files per environment rather than environment variables — declarative, auditable, reviewable in PRs

**Stack:** Docker · Kubernetes · Helm · GitHub Actions · AWS · Azure · GCP

**Stories:**
- [CNDI Docs with Docusaurus](./projects/cicd-infrastructure.md#cndi-docs-with-docusaurus) — Developer-facing documentation site for the CNDI CLI tool.
- [DPR and CNDI Landing Page](./projects/cicd-infrastructure.md#dpr-and-cndi-landing-page) — Marketing landing pages for the Polyseam platform with waitlist signups.
- [Kubernetes on VMware vSphere](./projects/cicd-infrastructure.md#kubernetes-on-vmware-vsphere) — K8s and Airflow deployment on vSphere using a local Hyper-V setup.
- [MicroK8s to Managed Kubernetes](./projects/cicd-infrastructure.md#microk8s-to-managed-kubernetes) — Why the self-managed K8s cost model didn't work and the move to EKS/AKS/GKE.
- [CNDI 2.0 Deno and Terraform](./projects/cicd-infrastructure.md#cndi-20-deno-and-terraform) — The major rewrite of the deployment CLI using Deno and Terraform.
- [Helm Templates for Five Services](./projects/cicd-infrastructure.md#helm-templates-for-five-services) — Deployment templates for Neo4j, MongoDB, MSSQL, NVIDIA GPU Operator, and Superset.
- [SSH TLS and GitOps with ArgoCD](./projects/cicd-infrastructure.md#ssh-tls-and-gitops-with-argocd) — Production infrastructure: certificates, ArgoCD, and GitOps deployment workflows.
- [Data Engineering POC](./projects/cicd-infrastructure.md#data-engineering-poc) — SQL Server → DuckDB → dbt → Azure Data Lake Storage pipeline.
- [Power Platform DevOps Pipeline](./projects/cicd-infrastructure.md#power-platform-devops-pipeline) — CI/CD for a Power Platform project that normally lives outside source control.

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

- **Full ownership, not just tickets:** I've taken two products from zero to production — including the architecture decisions, team standards, and customer conversations most developers don't own. At Polyseam I was the frontend lead, backend contributor, infra builder, and sometimes the person doing the user interview.
- **Ship to learn:** At a pre-revenue startup, the goal is getting the product in front of users fast enough to learn something real. I make pragmatic choices that move fast — and keep them easy to revisit once there's real feedback to optimize against.
- **Decisions I can explain:** I can tell you why I chose Neo4j over Postgres, Remix over Next.js, or Context over Redux — not because I followed a trend, but because each one was the right tradeoff for the specific constraints at the time.
- **Multiply the team:** I've mentored 10+ engineers and led 10+ knowledge-sharing sessions. I've set PR standards, testing patterns, and component libraries that reduced bugs and accelerated feature development across the team. I'm not just productive — I make the people around me more productive.

---

## Contact

- **Email:** harshil4076@gmail.com
- **LinkedIn:** [linkedin.com/in/techhp](https://linkedin.com/in/techhp)
- **GitHub:** [github.com/harshil4076](https://github.com/harshil4076)
