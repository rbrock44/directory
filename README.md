# Directory

> This project hosts links and descriptions of software projects I've created <br/>
> [Live - Directory](https://directory.ryan-brock.com/)

![preview](/screenshots/main.png)

---

## Table of Contents

- [What's My Purpose?](#whats-my-purpose)
- [How to Use](#how-to-use)
- [Technologies](#technologies)
- [Getting Started (Local Setup)](#getting-started-local-setup)
  - [Run Locally](#run-locally)
  - [Test](#test)
  - [GitHub Actions](#github-actions)
  - [Build](#build)
  - [Deploy](#deploy)
- [How to Contribute](#how-to-contribute)

---

## What's My Purpose?

This is a prerendered single-page angular frontend created to host links and descriptions to the other software creations I've made. It was inspired by zuul - which is a backend directory for microservice management

---

## How to Use

- `Social Banner` - At the top is a social banner containing buttons that link to my Github, LinkedIn, and BuyMeACoffee
- `Project Slider` - This slider swaps between `Personal` and `Professional` projects
- `Project` - Each project has the following properties
    - (Only `Personal`) Github Readme Link
    - Name (also a link to website, if available)
    - Description - must click to expand/see

Screenshots:
![expanded preview](/screenshots/expanded.png)
![professional preview](/screenshots/professional.png)

---

## Technologies

- Framework: `Angular 22`
- Language: `TypeScript 6`
- Testing: `Karma 6`
- Runtime: `Node 24`
- Deployment: `GitHub Pages`

---

## Getting Started (Local Setup)

- Install [Node](https://nodejs.org/en) 24 (pinned in `.nvmrc`)
- Clone the [repo](https://github.com/rbrock44/directory)

### Run Locally

```
npm install
npm start
```

Opens at `http://localhost:4200`.

### Test

```
npm test
```

Unit tests run with Karma.

### GitHub Actions

- `deploy.yml`
    - Trigger: push to `master`
    - Steps: installs dependencies, runs unit tests (`ng test --watch=false --browsers=ChromeHeadless`), builds with `npm run deploy`, adds the `CNAME`, publishes `dist/directory/browser` to GitHub Pages

### Build

```
npm run build
```

Output goes to `dist/directory/`.

### Deploy

Pushing to `master` deploys through GitHub Actions.

---

## How to Contribute

Found a typo or a small, obvious fix? Open a PR directly.
Want to change behavior or add something bigger? Open an issue first so we can talk it through before you put in the work.
