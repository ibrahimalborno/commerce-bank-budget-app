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
functionality, including the Gemini AI features.

---

## Overview

The app helps users track a budget: accounts are created with JWT based
sign up and login, spending is shown against the budget with dashboard
charts and a gauge that reacts to how much of the budget is used, and
an AI page uses Google Gemini to answer questions about the user's
budget.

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
| Java backend | Java, Spring Boot, Maven, Gemini connection service |
| Data | MySQL schema (MintConditionExampleDB.sql) |
| Auth & AI | JWT authentication, Google Gemini |

## Architecture

```text
React frontend (src/) ──► Node.js backend (backends/Node.js backend/) ──► Database
                                    └──► Gemini service (backends/Java Backend/) ──► Gemini
```

- `src/` holds the React app: pages, components, and the Axios API
  layer.
- `backends/Node.js backend/` holds the Node backend, with db and
  routes folders.
- `backends/Java Backend/` holds the Spring Boot backend and a
  separate Gemini connection project.
- `backends/MintConditionExampleDB.sql` is the example database
  schema.

## Run it locally

You need Node.js 22 or later, MySQL 8, and Java 17 with Maven for the coach.

1. **Database:** create a database, then load
   `backends/MintConditionExampleDB.sql` into it. This replaces any tables
   with the same names, so use a new database. The backend adds the
   `user_budgets` table itself the first time it starts.
2. **Backend:** in `backends/Node.js backend/`, copy `.env.example` to
   `.env` and fill it in. Then run `npm install` and `npm start`.
3. **App:** in the main folder, run `npm install` and `npm run dev`, then
   open http://localhost:5173.
4. **Coach (optional):** in `backends/Java Backend/java_gemini_connection/`,
   copy `.env.example` to `.env` and add a Gemini key. Then run
   `mvn spring-boot:run`.

The app talks to the Node backend. The Spring Boot login service in
`gs-spring-boot-main` is no longer used.

To test the backend, run `npm test` in its folder. The tests use the
database in `.env` and remove the accounts they create.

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
│   ├── Java Backend/      (Spring Boot backend, Gemini connection)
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
