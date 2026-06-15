# Data Catalog Platform

> A platform that maps all data sources in an organization and gives users a way to search, explore, and edit metadata through interactive graph visualization.

## Overview

The Data Catalog was built to solve a fundamental problem in enterprise data management: teams had no unified way to discover what data existed, understand how data sources related to each other, or trace lineage across the organization.

I designed and built this platform from scratch, working directly with the CEO to define requirements and iterating through multiple rounds of mockups and feedback before implementation.

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                   React Frontend                     │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────┐ │
│  │  Cytoscape   │  │  Node Forms  │  │  Search &  │ │
│  │  Canvas      │  │  & Property  │  │  Explore   │ │
│  │  (Graph Viz) │  │  Editor      │  │  Views     │ │
│  └──────┬───────┘  └──────┬───────┘  └─────┬──────┘ │
│         └─────────────────┼────────────────┘        │
│                           │                          │
│                    Apollo Client                      │
│                    (State & Cache)                    │
└───────────────────────────┬──────────────────────────┘
                            │ GraphQL
┌───────────────────────────┼──────────────────────────┐
│                    Apollo Server                      │
│                    (GraphQL API)                      │
│              Resolvers · Directives                   │
└───────────────────────────┬──────────────────────────┘
                            │ Cypher Queries
┌───────────────────────────┼──────────────────────────┐
│                     Neo4j Database                    │
│           Nodes · Relationships · Properties          │
│              Data Sources · Lineage Graph              │
└──────────────────────────────────────────────────────┘
```

## Key Technical Challenges

### 1. Graph Visualization with Cytoscape.js

The core interaction model required users to create data source nodes on a canvas, add properties, and draw relationships between them. I chose Cytoscape.js for this because it handles large graph layouts efficiently and provides built-in support for pan, zoom, and event handling.

The main challenge was keeping the canvas in sync with form submissions. Cytoscape expects its input data as an array of elements, and this array needed to update reactively after each submission. I used `useEffect` to watch for state changes and transform the data into Cytoscape's expected format.

```javascript
// Simplified pattern for syncing form data with Cytoscape
useEffect(() => {
  if (cy && elements.length > 0) {
    cy.json({ elements: formatForCytoscape(elements) });
    cy.layout({ name: 'cose' }).run();
  }
}, [elements]);
```

I also implemented custom background styling, node event handlers (click, hover, drag), and zoom controls to make the canvas feel intuitive for non-technical users.

### 2. Graph Data Modeling in Neo4j

The domain is inherently a graph problem — data sources have relationships to other data sources, and users need to traverse those relationships to understand lineage. Neo4j's Cypher query language made it straightforward to model this:

- **Nodes** represent data sources (databases, tables, APIs, files)
- **Relationships** represent data flow, dependency, or ownership
- **Properties** store metadata (schema, owner, description, tags)

Graph traversal queries like "show me all downstream consumers of this data source" are single Cypher queries rather than complex multi-join SQL.

### 3. Iterative Design Process

This project taught me the importance of iterative development. I started with requirements documentation, created mockups, received feedback on missing functionalities, worked with a designer on theming, and then implemented components one by one. The final product went through multiple iterations before it matched what was actually needed.

## What I Learned

- Canvas-based UIs require careful state management — you're essentially syncing two different representations of the same data (React state and Cytoscape's internal model)
- Graph databases are a natural fit for data catalog use cases, but require thinking about data modeling differently than relational databases
- It takes a couple of iterations to build the thing you wanted, and that's okay

## Stack

React · TypeScript · GraphQL · Apollo Client · Apollo Server · Neo4j · Cytoscape.js · Node.js · Material-UI

---

## Stories

### Building the First Dashboard
Turned the CEO's verbal vision into a working React dashboard with no designer, no mockups — gathered design inspiration from open-source repos and templates and built from there.

### Drag and Drop Preferences
Built one of the first complex interactive components in the app: a drag-and-drop interface for customizing user preferences.

### Business Glossary and Mentoring Interns
Built the core Business Glossary module while guiding interns through code reviews, paired sessions, and their first production contributions.

### Lineage View with Cytoscape
Visualized data flow as a directed graph of sources, transformations, and destinations using Cytoscape.js.

### CRUD on the Graph Canvas
Built full create, edit, and delete operations directly on the Cytoscape graph canvas with forms synced to canvas state.

### ReGraph to Cytoscape Migration
Led the research and migration from a $20K/year proprietary library to an open-source replacement without losing functionality.

### GraphQL Schema Design with Neo4j Library
Designed and iterated the GraphQL schema using the Neo4j GraphQL library as product requirements evolved.

### Apollo Server Backend Setup
Set up the full GraphQL service layer: Apollo Server, type definitions, resolvers, and custom business logic including Airflow DAG creation.

### Seeding the Database
Created seed scripts to populate Neo4j with realistic nodes, relationships, and properties for development and demos.

### Authentication System Design
Designed the platform's auth system and updated the GraphQL type definitions to support auth-related types and roles.

### Shared Components and Storybook
Established a shared React component library with Storybook documentation and a standard for how components are built and documented.

### Engineering Standards
Set the team's form validation patterns, theming system, testing standards, and PR review process from scratch.

### State Management with React Context
Implemented centralized state management using React Context to share state across multiple views and components.

### Profiling View and Scheduled Jobs
Built the data profiling UI and added the ability to schedule automated profiling jobs against connected data sources.

### Open Source Catalog Research
Researched Apache Atlas, DataHub, Amundsen, and others to map the competitive landscape and inform architecture decisions.

### Gamification Proof of Concept
Prototyped points, badges, and leaderboard mechanics to incentivize teams to keep data documentation complete and up to date.

### Project Put on Hold
The project was paused; what I built, what carried forward to the next product, and what I learned from the experience.
