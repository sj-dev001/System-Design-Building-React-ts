# Converting React Components to TypeScript

A React + TypeScript + Vite project demonstrating how to convert plain React components to TypeScript with proper type safety.

## Features

- **Greeting** – A functional component with typed props (`name: string`)
- **Counter** – A class component with typed state (`count: number`) and typed methods

## Tech Stack

- React 19
- TypeScript
- Vite

## Installation

```bash
npm install
```

## Usage

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Folder Structure

```
src/
├── components/
│   ├── Greeting.tsx    # Functional component with typed props
│   └── Counter.tsx     # Class component with typed state
├── App.tsx
└── main.tsx
```

## TypeScript Changes Explained

### Greeting Component

1. An `interface GreetingProps` defines the shape of the props (`name: string`).
2. The component function uses `{ name }: GreetingProps` to type the destructured parameter.
3. TypeScript will error if `name` is missing or not a string when `<Greeting>` is used.

### Counter Component

1. An `interface CounterState` defines the shape of the state (`count: number`).
2. An `interface CounterProps` (empty) is defined for the props generic parameter.
3. The class extends `Component<CounterProps, CounterState>` to enforce type safety on `this.state` and `this.setState()`.
4. The `increment` method has a `: void` return type annotation.

## Build

```bash
npm run build
```
