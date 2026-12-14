# BitSavvy Website

The BitSavvy website, built with [React](https://react.dev) and [Vite](https://vite.dev).

## Run it locally

You need [Node.js](https://nodejs.org) 20.19 or newer (or 22.12 or newer).

```bash
npm install
npm run dev     # opens on http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site on your computer and updates as you edit |
| `npm run build` | Builds the final site into `dist/` |
| `npm run preview` | Shows the built site on your computer |
| `npm run lint` | Checks the code for mistakes |
| `npm run check:team` | Checks the team files in `content/team/` |

## Where things are

| Folder | What's inside |
| --- | --- |
| `content/team/` | One file per team member |
| `public/` | Images and other files served as they are |
| `scripts/` | Reads and checks the team files |
| `src/pages/` | One file per page |
| `src/components/` | The parts that pages are made of |

## Your page on the Team site

Everyone has their own file in [`content/team/`](content/team/). Change your file and your page changes with it.

### Change your page

1. Open your file in `content/team/` on GitHub and click the pencil icon.
2. Make your changes and click **Commit changes**.
3. Choose **Create a new branch** and open a pull request.

### Add yourself

1. Copy [`content/team/_template.md`](content/team/_template.md) and name it `your-name.md` (lowercase, with dashes). The file name becomes your page address: `/team/your-name`.
2. Fill in your details between the `---` lines. The text below them is your "About" section, and you can use markdown there.
3. Open a pull request with your new file.

Optional extras:

- **Photo:** add a square photo at `public/team/your-name.jpg` and set `photo: /team/your-name.jpg`. Without one, your GitHub picture is used, then your initials.
- **Book a call:** set `calendly: https://calendly.com/you/your-event` to let visitors book a call from your page.

### If something is wrong in a file

The build stops and tells you which file has the problem and what to fix. The live site keeps running the old version, so a mistake can't break it. To check the files yourself, run `npm run check:team`.

## How changes go live

1. Open a pull request into `main`.
2. Someone on the team reviews it.
3. Once it is merged, the site rebuilds and goes live by itself in a few minutes.
