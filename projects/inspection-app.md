# Inspection Application

> A production application used by the municipal public works team for field inspections, with interactive mapping and full-stack architecture.

## Overview

Built for the Town of Orangeville's public works department to replace a paper-based field inspection process. The application lets inspectors capture data on-site, view locations on an interactive map, and submit structured reports that feed into the department's operational workflows.

## Architecture

```
┌─────────────────────────────────────┐
│          React Frontend              │
│   Multi-Step Forms · Map View        │
│   State: Hooks + Context API         │
└──────────────────┬──────────────────┘
                   │ REST APIs
┌──────────────────┼──────────────────┐
│            API Layer                 │
│       CRUD Endpoints · Validation    │
└──────┬───────────────────────┬──────┘
       │                       │
┌──────┴──────┐     ┌─────────┴────────┐
│  SQL Server │     │  GIS Map Service  │
│  Inspection │     │  Spatial Queries  │
│  Records    │     │  Location Data    │
└─────────────┘     └──────────────────┘

Deployed on: Microsoft Server Infrastructure
```

## Key Technical Details

- **Complex state management:** Multi-step inspection forms required managing state across several form stages while preserving data between steps. Used React hooks and Context API to lift state and avoid prop drilling across deeply nested components.
- **GIS integration:** Integrated a map service layer for spatial data, allowing inspectors to pin locations and view existing inspections geographically.
- **REST API design:** Built endpoints for full CRUD operations on inspection records with input validation and error handling.
- **Responsive layout:** Built with SASS/CSS to work on both desktop and tablet devices since inspectors use the application in the field.

## Stack

React · TypeScript · SQL Server · GIS Map Layer · REST APIs · SASS/CSS · Microsoft Server
