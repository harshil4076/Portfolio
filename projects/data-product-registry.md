# Data Product Registry

> A multi-tenant SaaS application for managing Data Product Lifecycle across enterprise data teams, with secure authentication, role-based access control, and automated user onboarding.

## Overview

The Data Product Registry was built to give enterprise data teams a centralized platform to create, version, govern, and manage data products throughout their lifecycle. I owned the full stack — from the GraphQL API and authentication system to the React/Remix frontend with 50+ reusable components.

This was the largest project I worked on at Polyseam, spanning the design system, authentication architecture, graph visualization, and CI/CD pipeline.

## Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    Remix Frontend                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │  Design   │  │  Auth    │  │  Data    │  │  Graph  │ │
│  │  System   │  │  Pages   │  │  Product │  │  Viz    │ │
│  │  (50+     │  │  Login   │  │  CRUD    │  │  Cyto-  │ │
│  │  comps)   │  │  Register│  │  Views   │  │  scape  │ │
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │
│                    Apollo Client                          │
│             (Reactive Cache · State Mgmt)                 │
└────────────────────────────┬─────────────────────────────┘
                             │ GraphQL
┌────────────────────────────┼─────────────────────────────┐
│                     Apollo Server                         │
│        Custom Directives (Auth · RBAC · Validation)       │
│                   TypeScript Resolvers                     │
└──────┬─────────────────────┼───────────────┬─────────────┘
       │                     │               │
┌──────┴──────┐  ┌──────────┴────────┐  ┌──┴────────────┐
│   Auth0     │  │      Neo4j        │  │    AWS SES    │
│   (OIDC)    │  │   (Graph DB)      │  │   (Email)     │
│   JWT · RBAC│  │   Data Products   │  │   Invitations │
│   Orgs      │  │   Relationships   │  │   Templates   │
└─────────────┘  └───────────────────┘  └───────────────┘
```

## Key Technical Challenges

### 1. Multi-Tenant Authentication System

The core challenge was building an auth system that supported organization-level isolation while keeping the onboarding flow simple for end users.

**Flow I designed:**
1. Admin creates an Organization (written to both Auth0 and Neo4j)
2. Admin invites users by email
3. AWS SES sends invitation with a registration link using a custom email template
4. User completes registration via the link
5. User is added to Auth0 and Neo4j within an atomic transaction
6. On login, server issues a JWT stored in the Remix session
7. Protected routes check the session and redirect unauthenticated users

**Atomic transactions across systems:**

The hardest part was ensuring data consistency across Auth0 and Neo4j. If a user is created in Auth0 but the Neo4j write fails, you have an orphaned record. I implemented try-catch rollback patterns:

```javascript
// Simplified pattern for atomic cross-system writes
async function createUser(userData) {
  let auth0User = null;
  try {
    // Step 1: Create user in Auth0
    auth0User = await auth0Client.createUser(userData);
    
    // Step 2: Create user node in Neo4j
    await neo4jSession.run(
      'CREATE (u:User {id: $id, email: $email, orgId: $orgId})',
      { id: auth0User.user_id, email: userData.email, orgId: userData.orgId }
    );
  } catch (error) {
    // Rollback: if Neo4j write failed, delete the Auth0 user
    if (auth0User) {
      await auth0Client.deleteUser({ id: auth0User.user_id });
    }
    throw error;
  }
}
```

### 2. Design System & Component Library

I built a shared component library used in 70% of new feature development. The library included:

- Consistent props APIs across all components
- Theming tokens (colors, spacing, typography)
- Documentation for each component
- 100+ unit tests using Jest and React Testing Library

This reduced bugs, improved visual consistency across the application, and significantly accelerated feature development because engineers could compose new views from existing building blocks.

### 3. Role-Based Access Control with GraphQL Directives

I implemented RBAC using custom GraphQL directives that could be applied to any query or mutation:

```graphql
type Query {
  dataProducts: [DataProduct!]! @auth(requires: VIEWER)
  adminSettings: AdminConfig! @auth(requires: ADMIN)
}
```

This approach was composable and reusable — adding access control to a new endpoint was a single directive annotation rather than writing custom middleware for each route.

### 4. Debugging Authorization-Related View Crashes

A production issue caused views to crash intermittently even when users appeared to have proper authorization. I traced the error from the UI component down to the GraphQL query layer and discovered that while the user had access to a data product node, they didn't have read access to related nodes that the query also fetched.

**Solution:** I designed an access-request flow where if a user lacks permission to view related data, the UI shows an "Ask Access" button instead of crashing. Once an admin approves the request, the user receives an email notification.

## What I Learned

- Authentication systems have significantly more complexity than they appear on the surface — edge cases around multi-system consistency, token refresh, and session management require careful thought
- Atomic transactions across external services (Auth0 + database) are critical for data integrity — without rollback patterns, you end up with orphaned records that are hard to debug
- Building a design system early pays dividends throughout the product's lifecycle
- The auth system I built laid the foundation for extending to Active Directory integration for bulk user onboarding

## Stack

React · Remix · TypeScript · GraphQL · Apollo Server · Apollo Client · Neo4j · Auth0 · JWT · AWS SES · Tailwind CSS · Jest · React Testing Library

---

## Stories

### Pivot to Data Product Registry
How the team transitioned from the paused Data Catalog to building a Data Mesh-based product registry from scratch.

### Tech Stack Decisions
Why Remix, GraphQL Yoga, and Neo4j — the evaluation process and tradeoffs behind every major stack choice on DPR.

### GraphQL Schema Design
Designing the type definitions and resolvers that modeled data products, organizations, users, and their relationships.

### Data Product CRUD
The full workflow for creating, versioning, and publishing data products so other teams can discover and consume them.

### Auto Registration via API
How deployed data products register themselves in DPR automatically using API keys — no manual entry required.

### Multi Tenant Auth with Auth0
OIDC-based auth with org-level isolation, email invitations, role-based access control, and atomic transactions across Auth0 and Neo4j.

### Remix Frontend from Scratch
Building 20+ routes and 50+ components in Remix with server-side rendering, file-based routing, and session management.

### Design System and Theming
The Tailwind-based shared component library and theming tokens that powered 70% of new feature development.

### Graph Visualization for DPR
Cytoscape-based views for searching, exploring, and tracing lineage between data products.

### Containerizing Web and API
Writing Dockerfiles and publishing separate images for the Remix web service and GraphQL API to GitHub Packages.

### Helm Chart and Kubernetes
The Helm chart that deployed the full DPR stack as a production Kubernetes cluster with per-environment values files.

### CNDI Multi Cloud Templates
One-command deployment templates for AWS, GCP, and Azure using the CNDI CLI tool.

### GitHub Actions CI CD
Automated pipeline that builds Docker images, publishes packages, and releases new chart versions on every merge to main.

### Open Sourcing DPR
Publishing DPR publicly with Discord community, self-hosting docs, and a SaaS waitlist.

### User Interviews and ICP
Discovery calls and customer research that shaped the product roadmap and defined the ideal customer profile.

### Data Product Templates
CNDI templates that let customers deploy their own data products as Kubernetes clusters that auto-register in DPR.

### Marketing Landing Pages
Building the product landing pages and contributing to positioning and messaging for the Polyseam platform.

### Technical Videos
Recording demos and architecture walkthroughs for the open-source community and potential customers.

### Technical Tradeoff Discussions
Participating in architecture and roadmap decisions directly with the CEO and CTO throughout the product's development.
