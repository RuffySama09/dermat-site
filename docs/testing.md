# Testing

## Commands

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run test:integration
```

Full verification:

```bash
npm run verify
```

## Unit Tests

`tests/unit/project-structure.test.mjs`

Checks:

- expected folder structure exists
- stale root source folders are absent
- unrelated local artifacts are ignored
- required clinic entities are preserved

## Integration Tests

`tests/integration/production-smoke.test.mjs`

Requires a successful production build first. It starts `next start` on port `3100` and verifies:

- home route returns `200`
- contact route renders combobox markup
- clinic route contains Manipal, Fortis, and Philomena location data
- appointment API accepts valid requests
- appointment API rejects malformed JSON

## Manual Checks

- Verify responsive layout on mobile, tablet, desktop, and ultra-wide.
- Confirm Google Maps directions open the expected location.
- Confirm booking form dropdowns work with mouse, touch, Tab, Enter, Escape, and arrow keys.
- Confirm dark mode contrast.
- Confirm Sanity Studio after real Sanity env values are configured.
