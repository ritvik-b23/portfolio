# Running this portfolio on a Mac

Works on both Apple silicon (M-series) and Intel Macs. Run every command in the **Terminal** app.

## 1. Install the tools (once)

Install [Homebrew](https://brew.sh):

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

When it finishes, it prints a **Next steps** section with a few commands. Run those too, then open a new Terminal window. Otherwise `brew` won't be found.

Install Git, Node.js and the GitHub CLI:

```bash
brew install git node gh
```

Check the Node version. It must be 20.19 or newer in the 20.x line, or 22.12 or newer:

```bash
node -v
```

## 2. Sign in to GitHub

```bash
gh auth login
```

Choose **GitHub.com**, then **HTTPS**, answer **Yes** to authenticating Git, then **Login with a web browser**. Sign in as **ritvik-b23**, the account that owns this repo.

Check which account is active:

```bash
gh auth status
```

If another account is active, switch to the right one:

```bash
gh auth switch --user ritvik-b23
```

## 3. Get the project

```bash
gh repo clone ritvik-b23/portfolio ~/portfolio
cd ~/portfolio
```

Set the commit name and email for this repo only, so other repos on the Mac are not affected:

```bash
git config user.name "Ritvik Bhatnagar"
git config user.email "ritvikbhatnagar6@gmail.com"
```

Install the packages:

```bash
npm ci
```

Don't copy `node_modules` over from the Windows PC. It contains Windows-only files.

## 4. Run it

```bash
npm run dev
```

Open the address it prints, normally http://localhost:5173. The page updates as you save files. Press **Control + C** to stop.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally with live reload |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site, to check it before publishing |
| `npm run lint` | Checks the code for problems |

## 5. Where to change things

| To change | Edit |
|---|---|
| Projects, experience, skills, education, links | `src/data.ts` |
| Layout, hero text, numbers row, About text | `src/App.tsx` |
| Breachly case study | `src/case-study.tsx` |
| Colours and fonts | `src/index.css` |
| Project screenshots | `public/shots/` |
| CV download | Replace `public/Ritvik-Bhatnagar-CV.pdf`, keeping the same name |
| Page title and link previews | `index.html` and `breachly.html` |

## 6. Publish a change

Get the latest version first, especially if you also work on the Windows PC:

```bash
git pull
```

Make your changes, then check that the site still builds:

```bash
npm run build
```

Commit and push:

```bash
git add .
git commit -m "Describe the change"
git push
```

Cloudflare rebuilds the site after each push to `main`. It is usually live within a few minutes at https://portfolio.ritvikbhatnagar.workers.dev.

## If something goes wrong

| Problem | Fix |
|---|---|
| `command not found: brew` | Run the commands from Homebrew's **Next steps**, then open a new Terminal window |
| `npm ci` or `npm run dev` fails with a missing package or "native binding" error | `rm -rf node_modules`, then `npm ci` |
| Port 5173 is already in use | Vite picks the next free port. Use the address it prints |
| Push is denied, or uses the wrong account | `gh auth switch --user ritvik-b23`, then `gh auth setup-git`, then push again |
| Push is rejected because the remote has newer commits | `git pull --rebase`, then `git push` |
