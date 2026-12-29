# Headroom

> Built as **Mint Condition**, then renamed and redesigned in December 2026.
> The coursework history below describes the original project.

Budgeting web app built as a group project for a data science class at UMKC. Commerce Bank oversaw the project. Team project name: Mint Condition.

> **Author:** Ibrahim Alborno, Computer Science student, University of
> Missouri–Kansas City (BS Computer Science, Dec 2025; MS Computer Science
> in progress). I was part of the group that built this project.
>
> **Purpose:** Coursework group project. This repository is a copy of the
> team's project, kept as a record of the work. The original team
> repository is https://github.com/Dnewsum/UMKC_Budget_App

---

## Status

Completed coursework project (Spring 2025). Built April to May 2025.
The team finished the Node.js build as the working version; a Spring
Boot backend was also built and connected for part of the
functionality, including Gemini AI features. The AI page was removed in
December 2026 and is still in the Git history.

---

## Overview

The app helps users track a budget: accounts are created with JWT based
sign up and login, spending is shown against the budget with dashboard
charts, and people can plan bills and goals, track their cards, and
import purchases from a bank's CSV file.

The frontend is a React and TypeScript single page app built with
Vite. Two backends were built during the project: a Node.js backend
with routes and a database layer, and a Java Spring Boot backend with
controllers, models, and repositories, plus a MySQL schema file for
example data.

## Objectives

1. Build a working budgeting app as a team, from UI to database.
2. Add user accounts with sign up, login, and JWT authentication.
3. Show budget usage clearly with charts and a budget gauge.
4. Connect an AI assistant (Google Gemini) to budget data.
5. Try the same backend in two stacks, Node.js and Spring Boot, and
   compare how far each got.

## Tools & Technologies

| Category | Tools / Technologies |
| -------- | -------------------- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, React Router |
| Charts | Recharts |
| Node backend | Node.js, Express style routes, Axios API client |
| Java backend | Java, Spring Boot, Maven |
| Data | MySQL schema (MintConditionExampleDB.sql) |
| Auth | JWT authentication |

## Architecture

```text
React frontend (src/) ──► Node.js backend (backends/Node.js backend/) ──► Database
```

- `src/` holds the React app: pages, components, and the Axios API
  layer.
- `backends/Node.js backend/` holds the Node backend, with db and
  routes folders.
- `backends/Java Backend/` holds the Spring Boot backend.
- `backends/MintConditionExampleDB.sql` is the example database
  schema.

## Run it locally

You need Node.js 22 or later and MySQL 8.

1. **Database:** create an empty database. The backend adds its tables
   the first time it starts.
2. **Backend:** in `backends/Node.js backend/`, copy `.env.example` to
   `.env` and fill it in. Then run `npm install` and `npm start`.
3. **App:** in the main folder, run `npm install` and `npm run dev`, then
   open http://localhost:5173.

The app talks to the Node backend. The Spring Boot login service in
`gs-spring-boot-main` is no longer used.

To test the backend, run `npm test` in its folder. The tests use the
database in `.env` and remove the accounts they create.

## Put it online

The app and its backend run on Vercel as one project, set up in
`vercel.json` and `api/index.js`. The database is hosted separately. These
steps use TiDB Cloud Starter, which works like MySQL.

1. **Database:** create a Starter instance at https://tidbcloud.com, then
   open its connection details and create a password.
2. **App:** import this repository at https://vercel.com/new. Keep the root
   folder and the suggested settings.
3. **Settings:** before deploying, add these environment variables:

   | Name | Value |
   | ---- | ----- |
   | `DB_HOST`, `DB_USER`, `DB_PASSWORD` | From the connection details |
   | `DB_PORT` | `4000` |
   | `DB_NAME` | `test`, or a database you created |
   | `DB_SSL` | `true` |
   | `JWT_SECRET` | A new random value, made with the command below |

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

4. **Deploy.** The tables are added on the first request. After that, every
   change to `Main` updates the live app.

Never reuse a password or secret that was once in this repository, and
don't load `MintConditionExampleDB.sql` into a live database, because its
example accounts are public.

## Security Considerations

- **JWT authentication:** sign up and login issue tokens used for
  authenticated requests. Passwords are hashed with bcrypt.
- **Cards:** only a card's name and last four digits are stored. The
  backend drops anything else.
- **Passwords and keys stay out of the frontend:** API calls go
  through the backend rather than calling services directly from the
  browser.
- **Coursework scope:** the app was built for a class demo, not for
  real banking data, and should not be used with real account
  credentials.

## Challenges & Lessons Learned

The main lesson was coordination: the frontend, two backends, and the
database all had to agree on the same API shape while four people were
building at once. The Spring Boot backend worked but only part of the
functionality was moved over before the deadline, so the Node.js build
stayed the main one. The Gemini connection took longer than expected
because it needed its own service on the Java side.

## Future Improvements

- Finish moving the remaining features to one backend instead of two.

## Repository Structure

```text
commerce-bank-budget-app/
├── src/          (React frontend: pages, components, API layer)
├── backends/
│   ├── Node.js backend/   (Node backend: db, routes)
│   ├── Java Backend/      (Spring Boot backend)
│   └── MintConditionExampleDB.sql
├── public/       (static assets and images)
└── README.md
```

## Related Project

My other projects are on my main GitHub account:
https://github.com/ibrahimalborno

- **Enterprise Hybrid Cloud Security Engineering Lab:** hybrid AWS and
  Azure security lab built with Terraform, Ansible, and security
  monitoring.
- **Cyber Defense & SOC Detection Engineering Platform:** SIEM
  monitoring, IDS detection, and incident response lab.
- **Secure Multi-Site Enterprise Network:** multi-site network design
  with VLANs, OSPF, BGP, and IPsec VPNs.
- **LLM Cloud Deployment with Terraform:** LLM web app deployed to
  Google Cloud Run with Terraform.
