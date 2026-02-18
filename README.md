# Merge Three Collections (TypeScript)

A small TypeScript project that implements:

`merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]`

Returns a single ascending array from three inputs with these constraints:
- `collection_1` is sorted in descending order (max → min)
- `collection_2` and `collection_3` are sorted in ascending order (min → max)
- No use of any sort function

## Algorithm
- Use three pointers:
  - `collection_1` from the end (smallest at the end)
  - `collection_2`, `collection_3` from the start
- At each step, pick the smallest among the three heads and push to result.
- Advance every pointer that matches the chosen minimum to handle duplicates.
- Time `O(n)` total; extra space `O(1)` excluding the result.

## Project Structure

- `src/merge.ts` — implementation
- `tests/merge.test.ts` — unit tests (Vitest)
- `src/index.ts` — demo runner

## Prerequisites
- Node.js (LTS recommended) and npm

## Setup

```bash
npm install
```

## Run Tests

```bash
npm test
```

## Demo

```bash
npm run demo
```

This prints the merged ascending array to the console.

## Type Check

```bash
npm run typecheck
```

## Build

```bash
npm run build
```

## Usage Example

```ts
import merge from './src/merge';

const collection_1 = [9, 7, 5, 2];   // descending
const collection_2 = [0, 3, 6, 10];  // ascending
const collection_3 = [1, 4, 8, 11];  // ascending

const result = merge(collection_1, collection_2, collection_3);
// result => [0,1,2,3,4,5,6,7,8,9,10,11]
```

