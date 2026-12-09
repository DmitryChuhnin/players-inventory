# Player inventory

Game inventory panel built with Vue 3, TypeScript, Pinia and Vue Router. Requires Node.js 26 LTS.

The backend is emulated with [MSW](https://mswjs.io). Handlers in `src/mocks` intercept
`GET /api/inventory` in the browser and generate random Backpack and Nexus inventories
on every request. The `case` query parameter selects a scenario for both tabs:

- `/` or `/?case=1`: regular inventory, 24 items per tab
- `/?case=2`: almost empty inventory, 4 items per tab
- `/?case=3`: overflowing inventory, 52 items per tab, the grid scrolls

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
