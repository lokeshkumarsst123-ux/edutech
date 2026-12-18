# EduSpark Architecture Overview

## Monorepo Structure
- `apps/student-mobile`: Expo (React Native + TypeScript + Expo Router)
- `apps/api`: NestJS + TypeScript + Prisma ORM + PostgreSQL + Redis
- `apps/admin-web`: React + Vite + TypeScript
- `packages/shared-types`: Shared TypeScript contracts
- `packages/validation`: Shared Zod validation schemas

## Core Principles
1. **Database-driven curriculum**: Board -> Class (5-12) -> Subject -> Course -> Chapter -> Lesson -> Media & Assessment.
2. **Server-controlled progression & rewards**: Video progress, assessment grading, points ledger, and order redemptions are validated server-side with idempotency keys and database transactions.
3. **Provider abstractions**: OTP delivery and video transcoding/HLS delivery sit behind service interfaces so providers can be swapped without耦合 to business logic.
