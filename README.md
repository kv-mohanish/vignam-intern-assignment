# Forge CNC landing page — internship assignment

An interactive CNC manufacturing landing page concept, originally built for an internship assignment. The quality follow-up retains the original design and 3D assets while improving navigation, local build reproducibility, 3D model instance isolation and the CAD-picker demo.

## Run

Requires Node.js 20+.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Validate

```sh
npm exec tsc -- --noEmit
npm run build
```

## Stack and boundaries

Next.js App Router, React, TypeScript, Tailwind CSS, Three.js, React Three Fiber and Drei. The motor and environment are bundled locally. WebGL is required for the preview; the rest of the page is usable without it. The optional YouTube embed requires an internet connection. The brand, capabilities and statistics are sample landing-page content, not verified business claims. The CAD chooser validates the local file type and size only; no file contents are sent and there is no quoting or manufacturing backend.

This is a follow-up enhancement, not a revised historical submission.
