# Player inventory

Game inventory panel built with Vue 3, TypeScript, Pinia and Vue Router. Requires Node.js 26 LTS.

The backend is emulated with [MSW](https://mswjs.io). Handlers in `src/mocks` intercept
`GET /api/inventory` in the browser and generate a random inventory on every request.
The `case` query parameter selects a scenario:

- `/` or `/?case=1`: regular inventory, 24 items
- `/?case=2`: almost empty inventory, 4 items
- `/?case=3`: overflowing inventory, 52 items, the grid scrolls

## Project setup

```sh
npm install
```

### Compile and hot-reload for development

```sh
npm run dev
```

### Type-check, compile and minify for production

```sh
npm run build
```

### Lint and format

```sh
npm run lint
npm run format
```
