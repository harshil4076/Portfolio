# Enterprise Integration Services

> Integration services connecting the municipal ERP with multiple operational systems, automating data flows across departments.

## Overview

The Town of Orangeville operated several disconnected systems — an ERP, a CRM, a Parking Enforcement system, and others. Data was being manually reconciled between these systems, causing delays, duplication, and errors. I designed and built integration services to automate these data flows.

## Architecture

```
┌─────────────┐     ┌──────────────────────┐     ┌──────────────────┐
│             │     │                      │     │                  │
│    ERP      │◄───►│  Integration Service │◄───►│   CRM            │
│             │     │                      │     │                  │
└─────────────┘     │  - Authentication    │     └──────────────────┘
                    │  - Data Transform    │
┌─────────────┐     │  - Error Handling    │     ┌──────────────────┐
│   Parking   │◄───►│  - Retry Logic       │◄───►│   Other Systems  │
│ Enforcement │     │  - Logging           │     │                  │
└─────────────┘     └──────────────────────┘     └──────────────────┘
```

## Key Technical Details

- **API-based extraction and transformation:** Built pipelines that pull data from source systems, transform it to match the target schema, and push it to destination systems.
- **Authentication handling:** Each system had different auth mechanisms. The integration service manages credentials, token refresh, and session handling for each connected system.
- **Error handling and retry logic:** Network failures and API rate limits are expected. Built retry logic with exponential backoff and logging for failed operations so they can be investigated and replayed.
- **Idempotent operations:** Designed writes to be idempotent so that retried operations don't create duplicate records.

## Impact

Eliminated manual data reconciliation across departments, reducing errors and freeing up staff time that was previously spent on manual data entry and cross-referencing.

## Stack

REST APIs · SQL · Microsoft Server · Power Automate
