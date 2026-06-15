# App Graph Builder

A simple ReactFlow application built with React, TypeScript, Zustand, TanStack Query, and shadcn/ui.

## Setup

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run typecheck
```

## Features

* Top bar, left rail, right panel, and graph canvas
* ReactFlow graph with nodes and edges
* Drag, select, and delete nodes
* Zoom and pan support
* Dotted background
* App switching
* Node inspector with tabs
* Status badge
* Editable node name and description
* Synced slider and number input
* Mock API with loading and error states
* Zustand state management
* Responsive mobile drawer

## Tech Stack

* React + Vite
* TypeScript
* ReactFlow
* Zustand
* TanStack Query
* shadcn/ui
* Tailwind CSS

## Key Decisions

* Zustand is used for UI state.
* TanStack Query is used for API data.
* ReactFlow is used for graph rendering.
* Mock APIs simulate backend requests.

## Known Limitations

* Data is stored in memory only.
* Changes are not saved after page refresh.
* No real backend is used.
