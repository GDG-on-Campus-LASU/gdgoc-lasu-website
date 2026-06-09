r# CLAUDE.md — Project Documentation and Agent Guidelines

## Purpose

This document serves as the single source of truth for project-wide information. It contains:
-   High-level project overviews
-   System architecture
-   Development workflows
-   Coding standards and naming conventions
-   Common patterns and reusable components
-   Integration guidelines
-   Testing strategies
-   Agent behavior protocols
w 
## Audience

This document is intended for:
-   Human developers (core team, new hires, contributors)
-   AI coding agents (LLMs, automation tools)
-   Code review systems
-   Deployment pipelines

## 1. High-Level Project Overview

### 1.1 What This Project Is

[Add a concise description of the project here. What problem does it solve? What is its main purpose?]

### 1.2 Key Objectives

- [Objective 1]
- [Objective 2]
- [Objective 3]

### 1.3 Current Status

- [e.g., Phase 1: Core infrastructure complete, Phase 2: UI development in progress, etc.]
- [Key milestones achieved]
- [Known issues or areas needing attention]

## 2. System Architecture

### 2.1 Tech Stack

```mermaid
graph TD
    User[User Browser]
    CDN[CDN / Edge Network]
    WAF[WAF / Security]
    LoadBalancer[Load Balancer]
    API[API Gateway]
    Auth[Authentication Service]
    DB[Primary Database]
    Cache[Cache / Redis]
    Queue[Message Queue]
    Worker[Background Workers]
    Analytics[Analytics Pipeline]
    Monitoring[Monitoring / Logging]
```

| Component            | Technology                 | Purpose                                                 |
| -------------------- | -------------------------- | ------------------------------------------------------- |
| Frontend             | [e.g., React 19, Next.js 14] | [Description]                                         |
| Backend APIs         | [e.g., Node.js, Python]    | [Description]                                         |
| Database             | [e.g., PostgreSQL, MongoDB] | [Description]                                         |
| Cache                | [e.g., Redis, Memcached]   | [Description]                                         |
| Message Queue        | [e.g., RabbitMQ, Kafka]    | [Description]                                         |
| Infrastructure       | [e.g., Docker, K8s]        | [Containerization and orchestration]                  |
| CI/CD                | [e.g., GitHub Actions]       | [Automation pipelines]                                  |
| Monitoring           | [e.g., Prometheus, Grafana]  | [Metrics, logs, alerting]                             |

### 2.2 Architecture Diagrams

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client App
    participant GW as Gateway
    participant Auth as Auth Service
    participant DB as Database
    participant Cache as Cache

    U->>C: Access App
    C->>GW: Request Data
    GW->>Auth: Verify Token
    Auth-->>GW: Valid/Invalid
    GW->>DB: Query Data
    DB-->>GW: Results
    GW->>Cache: Store Results
    Cache-->>GW: Cache Hit/Miss
    GW-->>C: Response Data
```

[Add more architecture diagrams here as needed: data flow, deployment architecture, etc.]

## 3. Development Workflow

### 3.1 Branch Naming Conventions

**Format**: `<type>/<scope>/<short-description>`

**Types**:
- `feat`: New features
- `fix`: Bug fixes
- `docs`: Documentation changes
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or correcting tests
- `chore`: Build process, CI, tooling

**Examples**:
- `feat/auth/implement-jwt-login`
- `fix/api/resolve-404-error`
- `docs/readme/update-installation-instructions`

### 3.2 Commit Message Guidelines

**Format**:
```
<type>(<scope>): <short-description>

[Optional longer description]

[Optional ticket reference: Fixes #123]
```

**Rules**:
- First line: 50 characters max
- Use imperative mood (e.g., "Add" not "Added" or "Adds")
- Separate subject from body with a blank line
- Keep body concise but descriptive

### 3.3 Pull Request (PR) Process

1.  Open PR from feature branch to `develop` or `main`
2.  Ensure CI checks pass
3.  Add at least two approvals from core team
4.  Verify automated tests pass
5.  Link to relevant tickets/issues
6.  After merge, delete feature branch

## 4. Coding Standards and Naming Conventions

### 4.1 File Naming

**Components**:
- PascalCase for React components: `UserProfile.tsx`
- camelCase for functions/hooks: `useAuth.ts`
- kebab-case for CSS modules: `UserProfile.module.css`

**General Files**:
- Use kebab-case: `api-client.ts`, `data-transformer.ts`
- Index files: `index.ts` (exports only), `index.d.ts` (type definitions)

### 4.2 Variable and Function Naming

- Use descriptive names: `const calculateTotalPrice = (items) => ...`
- Avoid single-letter variables except for common iterators (`i`, `j`, `k`)
- Booleans should read like questions: `isUserActive`, `hasPermission`
- Functions: verb-based names `getUserData()`, `validateEmail()`
- Constants: UPPER_SNAKE_CASE `MAX_LOGIN_ATTEMPTS`

### 4.3 Code Structure

```typescript
// Imports
import React from 'react';
import { useState, useEffect } from 'react';
import styles from './UserProfile.module.css';
import { User } from '@/types/user';

// Interfaces and Types
interface UserProfileProps {
  userId: string;
}

interface UserProfileState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

// Component
function UserProfile({ userId }: UserProfileProps) {
  // State
  const [state, setState] = useState<UserProfileState>({
    user: null,
    loading: true,
    error: null
  });

  // Effects
  useEffect(() => {
    loadUser(userId);
  }, [userId]);

  // Methods
  const loadUser = async (id: string) => {
    try {
      const response = await fetch(`/api/users/${id}`);
      const data = await response.json();
      setState({ user: data, loading: false, error: null });
    } catch (err) {
      setState({ user: null, loading: false, error: 'Failed to load user' });
    }
  };

  // Render
  if (state.loading) return <div>Loading...</div>;
  if (state.error) return <div>Error: {state.error}</div>;

  return (
    <div className={styles.container}>
      <h1>{state.user?.name}</h1>
      <p>{state.user?.email}</p>
    </div>
  );
}

// Exports
export default UserProfile;
```

### 4.4 Commenting Guidelines

**When to comment**:
- Complex logic that's not immediately obvious
- Workarounds for known bugs
- API integrations with specific requirements
- Performance optimizations with trade-offs
- TODOs for future improvements

**When NOT to comment**:
- Obvious code (e.g., `const x = 1 + 2;`)
- Standard library usage
- Trivial code

**Comment examples**:
```typescript
// FIXME: This is a temporary workaround for bug #123
// TODO: Remove this when the API is fixed
// NOTE: This uses a non-standard authentication method
