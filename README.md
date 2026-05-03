# React Image Gallery

A small Vite + React app that fetches image data from the Picsum API and renders it as a simple gallery with a navbar and footer.

## Features

- Fetches a list of images from `https://picsum.photos/v2/list`
- Displays each image with its author name
- Built with React, Vite, Axios, and Tailwind CSS

## Tech Stack

- React 19
- Vite
- Axios
- Tailwind CSS 4

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install Dependencies

```bash
npm install
```

### Run the App

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Project Structure

```text
src/
	App.jsx
	main.jsx
	index.css
	component/
		Navbar.jsx
		Footer.jsx
```

## How It Works

The app loads image metadata in `App.jsx` with Axios inside a `useEffect` hook. The response is stored in component state and mapped into gallery cards that show the image and author.

## Notes

- The gallery currently loads page 2 with a limit of 30 items.
- The navbar and footer are static components used to frame the gallery view.