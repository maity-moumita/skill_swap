# SkillSwap

A responsive skill-exchange site built with Next.js App Router and React.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```


## Working submission form

- Validates the name, teaching skill, and learning skill.
- Saves submitted swaps in the browser's `localStorage`.
- Shows a confirmation and the five most recent submissions.
- Exports all locally saved submissions as a CSV file.
- Allows the user to clear locally saved submissions.

**Storage note:** this is a static website, so submissions are saved only in the browser/device that submits them. They are not sent to a central database and will not automatically appear on another visitor's device.

#
