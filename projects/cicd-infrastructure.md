# CI/CD & Cloud Infrastructure

> Containerization and deployment infrastructure for the Polyseam platform, enabling daily production deployments across multiple cloud providers.

## Overview

When I joined Polyseam, there was no automated deployment pipeline. Shipping changes required manual intervention, which slowed iteration and introduced human error. I designed and built the full CI/CD pipeline and containerization strategy, working with the CTO and DevOps engineer to understand the existing Kubernetes infrastructure on AWS.

## Pipeline Architecture

```
Developer pushes code
        │
        ▼
┌───────────────────┐
│   Pull Request     │
│   Code Review      │
│   Unit Tests Run   │
└────────┬──────────┘
         │ Merge to main
         ▼
┌───────────────────┐     ┌────────────────────┐
│  GitHub Actions    │────►│  GitHub Container   │
│  Build Docker      │     │  Registry           │
│  Image             │     │  (Image Storage)    │
└────────┬──────────┘     └────────────────────┘
         │
         ▼
┌───────────────────┐
│  GitHub Actions    │
│  Release Helm      │
│  Chart Version     │
└────────┬──────────┘
         │
         ▼
┌───────────────────────────────────────────┐
│           Kubernetes Clusters              │
│                                           │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  │
│  │  AWS    │  │  Azure  │  │  GCP    │  │
│  │  Test   │  │  Test   │  │  Prod   │  │
│  └─────────┘  └─────────┘  └─────────┘  │
│                                           │
│  Deployed via Helm + Internal CLI Tool    │
└───────────────────────────────────────────┘
```

## What I Built

### Dockerfiles
Separate Dockerfiles for frontend and backend services, optimized for production (multi-stage builds, minimal final image size).

### GitHub Actions Workflows
- **Image build workflow:** Triggered on PR merge to main. Builds the Docker image and pushes it to GitHub Container Registry as a package.
- **Helm chart release workflow:** Creates a new versioned release of the Helm chart in the GitHub repo.

### Helm Charts
- Created chart templates following the official Helm guide
- Separate values files for test and production environments
- Templated configuration for environment-specific settings (replicas, resource limits, environment variables)

### Documentation
Wrote extensive documentation covering:
- How to deploy to test and production
- How the GitHub Actions workflows work
- How to modify Helm chart values
- Troubleshooting common deployment issues
- Inline code comments explaining design decisions

## Bugs Found and Fixed

During multi-cloud deployment testing, I discovered critical bugs in the internal CLI tool used to manage deployments. The bugs manifested during cross-cloud operations and were causing silent failures. I reported them, helped reproduce them consistently, and the fixes improved the CLI's stability and test performance for the broader team.

## Impact

- Developers could ship changes to test and production with a single PR merge
- Daily deployments became the norm
- New team members could understand and run deployments from the docs alone

## Stack

Docker · Kubernetes · Helm · GitHub Actions · AWS · Azure · GCP · GitHub Container Registry

---

## Stories

### CNDI Docs with Docusaurus
Writing the developer-facing documentation site for the CNDI CLI — installation, usage, templates, and configuration reference.

### DPR and CNDI Landing Page
Building the marketing-facing landing pages for the Polyseam platform including product positioning and waitlist signups.

### Kubernetes on VMware vSphere
Testing a full K8s and Airflow deployment on VMware vSphere using a local Hyper-V setup before committing to cloud providers.

### MicroK8s to Managed Kubernetes
The decision to abandon self-managed MicroK8s for EKS, AKS, and GKE — what the cost model revealed and what changed.

### CNDI 2.0 Deno and Terraform
The major rewrite of the deployment CLI using Deno for the runtime and Terraform for infrastructure provisioning.

### Helm Templates for Five Services
Building deployment templates for Neo4j, MongoDB, MSSQL, NVIDIA GPU Operator, and Apache Superset.

### SSH TLS and GitOps with ArgoCD
Learning production infrastructure patterns: SSH key management, Let's Encrypt certificates, ArgoCD, and GitOps deployment workflows.

### Data Engineering POC
A pipeline reading from SQL Server via DuckDB, transforming with dbt, and landing results in Azure Data Lake Storage.

### Power Platform DevOps Pipeline
Building a GitHub Actions CI/CD pipeline for a Power Platform project that normally lives entirely outside source control.
