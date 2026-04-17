# ZipNode

A minimal in-browser file compressor. Select a file, get a ZIP — no uploads, no servers.

## Features

- Client-side compression via [fflate](https://github.com/101arrowz/fflate)
- Streaming support for large files (chunked reads, no full memory load)
- Real-time progress bar
- Dark / light theme with system preference detection
- Zero backend

## Stack

- [Vite](https://vitejs.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [fflate](https://github.com/101arrowz/fflate)

## Getting Started

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

## Project Structure

```
src/
  main.ts          # entry point, event listeners
  js/
    compress.ts    # zip streaming logic
    ui.ts          # DOM helpers, theme
  css/
    style.css      # Tailwind import
  assets/          # static assets
```
