# Headroom

[![Check](https://github.com/ibrahimalborno/commerce-bank-budget-app/actions/workflows/check.yml/badge.svg)](https://github.com/ibrahimalborno/commerce-bank-budget-app/actions/workflows/check.yml)

A budgeting web app that shows what's safe to spend. It brings purchases,
cards, bills and savings goals together, and sets upcoming bills aside
before it tells you what's left.

![The overview, with the amount that is safe to spend, cards, a spending chart and recent purchases](docs/overview.png)

## What it does

- **Safe to spend:** your monthly budget, minus what you've spent and the
  bills still to come.
- **Charts:** spending by category or card, six months side by side, and a
  calendar of daily spending.
- **Bank import:** reads a CSV file from your bank, sorts purchases into
  categories and skips ones already added.
- **Plans:** category limits, savings goals and bills that repeat each
  month.
- **Accounts:** sign up, log in and see the same budget on any device. If
  two devices change it at once, neither overwrites the other unnoticed.
- **Your data:** download purchases as a CSV file or everything as JSON,
  or delete the account and all of it.
- **Demo:** everything works with sample data, without an account.

| Front page | Trends |
| ---------- | ------ |
| ![The front page, playing through a sample month](docs/home.png) | ![Spending over the month and the last six months](docs/trends.png) |

## Background

Headroom began as **Mint Condition**, a group project by four students in a
data science class at the University of Missouri–Kansas City, built in
April and May 2025. Commerce Bank oversaw the project. The team's original
repository is https://github.com/Dnewsum/UMKC_Budget_App.

I'm Ibrahim Alborno, one of the four (BS Computer Science, December 2025;
MS Computer Science, December 2026). In December 2026 I had this copy
redesigned and extended, using Claude Code, an AI coding tool.

| Original team project, 2025 | Added in 2026 |
| --------------------------- | ------------- |
| React and TypeScript app with a budget dashboard and charts | New name, design and layout for every screen |
| Node.js backend with sign up and login | Budgets saved to accounts, and a fix so new accounts can log back in |
| MySQL database | Bank import, repeating bills, goals and past months |
| Spring Boot login service and a Gemini AI page | Account settings, login protection, tests and setup for Vercel |

The AI page was removed in the redesign. The Spring Boot service is kept as
part of the coursework, but the app no longer uses it.

## Built with

| Part | Tools |
| ---- | ----- |
| App | React 19, TypeScript, Vite, Tailwind CSS, React Router, Recharts |
| Backend | Node.js, Express 5, JWT, bcrypt |
| Database | MySQL 8, or TiDB Cloud when hosted |
| Tests | Node's test runner, against a real database, on every pull request |

```text
React app (src/) ──► Express API (backends/Node.js backend/) ──► MySQL
```

## Run it locally

You need Node.js 22 or later and MySQL 8.

1. **Database:** create an empty database. The backend adds its tables
   the first time it starts.
2. **Backend:** in `backends/Node.js backend/`, copy `.env.example` to
   `.env` and fill it in. Then run `npm install` and `npm start`.
3. **App:** in the main folder, run `npm install` and `npm run dev`, then
   open http://localhost:5173.

To see only the demo, skip the first two steps.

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

## Security

- Passwords are hashed with bcrypt. Sessions use signed tokens that last a
  week, and changing the password ends every other session.
- Repeated wrong passwords are blocked for 15 minutes. The count is kept in
  the database, so it holds when the backend runs as several copies.
- Pages are sent with a content security policy that only allows the app's
  own scripts.
- Only a card's name, type, network and last four digits are stored. The
  backend drops anything else.
- The app never connects to a bank or asks for a bank login.
- This is a portfolio project, so don't use a password you use elsewhere.

## Not built yet

- Resetting a forgotten password. It needs a service that sends email.
- Checking that a new account's email address is real, for the same reason.

## Folders

```text
src/                         React app
api/                         Entry point for Vercel
backends/Node.js backend/    API, database setup and tests
backends/Java Backend/       Original Spring Boot login service, unused
backends/*.sql               Original coursework database with made-up data
docs/                        Screenshots
```

## My other projects

These are on [my GitHub profile](https://github.com/ibrahimalborno):

- **Enterprise Hybrid Cloud Security Engineering Lab:** hybrid AWS and
  Azure security lab built with Terraform, Ansible and security monitoring.
- **Cyber Defense & SOC Detection Engineering Platform:** SIEM monitoring,
  IDS detection and incident response lab.
- **Secure Multi-Site Enterprise Network:** multi-site network design with
  VLANs, OSPF, BGP and IPsec VPNs.
- **LLM Cloud Deployment with Terraform:** LLM web app deployed to Google
  Cloud Run with Terraform.
