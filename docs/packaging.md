# Packaging decisions

## Distribution

- Publish the source repository publicly on GitHub and install tagged releases through the GitHub package URL.
- Keep the root package named `design-system` and `private: true` for now. This supports GitHub-based installation and prevents accidental publishing to the npm registry.
- Expose the CSS tokens and semantic DTCG token files from the package root.
- Build the first framework adapter for React, matching the Next.js ticket platform. React is a peer dependency; the UI styles use the exported CSS tokens and do not require Tailwind.
- `design-system/react` is an explicit Client Component entry point for Next.js App Router. It is safe to import from a Server Component; components hydrate on the client, with initial markup server-rendered. Callback props must originate in a Client Component. `design-system/icons` and token/CSS entry points do not declare a client boundary.
- Implement the documented component specs in the React adapter before calling the package ready for product use.
- The adapter source is `react/index.tsx`; compiled CommonJS and TypeScript declarations are generated under `dist/react/` during `npm run build` / Git dependency preparation.
- Import `design-system/tokens.css` and `design-system/react/styles.css` from the product's global stylesheet, then import components from `design-system/react`.
- `React (initial)` in a component Status table means an exported first-pass implementation is available. Review keyboard behavior, accessibility, all spec variants and visual token mapping before labeling that component complete.
- React adapter requirements exposed missing layout tokens for shadow opacity and motion. These are generated as `opacity.shadow`, `motion.duration.fast`, and `motion.duration.slow` in `tokens/layout.json` and consumed through CSS variables.
- The React development preview is in `preview/react/` and is started with `npm run react:dev`. Its Vite-only ES module icon registry is generated locally and excluded from the published package; the package continues to expose the CommonJS icon registry.

## Product themes

- Components consume semantic role names and layout tokens only.
- Apps may provide their own light and dark token files that override the same semantic roles. This keeps the components reusable while allowing product branding.
- The ticket platform should use its navy and typography choices through a product theme; component source should not contain TransCongo brand values.

## Icons

- Use Material Symbols Rounded, weight 400, unfilled by default.
- Use the pinned development source `@material-symbols/svg-400@0.51.0`, which contains the complete Rounded catalog. It is a development-time source, not a runtime service.
- Generate local, current-color SVG React icons from a curated manifest of common UI and product symbols. Do not load icons from Google or render icon names as text at runtime.
- Add a missing symbol by adding its catalog name to the manifest and regenerating the local icon exports. Keep icon updates pinned to an exact upstream package version.
- Preserve the source Apache 2.0 license at `icons/material-symbols/LICENSE` and attribution in `THIRD_PARTY_NOTICES.md` with the redistributed symbols.
- Keep the custom `File type icon` component separate from Material Symbols.

## License

- License original design-system files under Apache 2.0.
- Preserve the upstream Apache 2.0 license and attribution for Material Symbols assets. The root `LICENSE` covers the original project files; third-party notices accompany redistributed icon assets.

## Ready-to-publish checklist

- React components exported from stable `design-system/react` and `design-system/icons` entry points; component specs remain the authority for props, states, and visual behavior.
- `npm run build` succeeds and `npm pack --dry-run` contains the generated React adapter, declarations, tokens, specs, local symbols, and required license notices.
- Consumer installation and theme instructions are documented in `README.md`.
- Local Rounded SVG catalog generated from the manifest, including common navigation, form, file, status, transport, telemetry, and storage symbols.
- Git repository initialized in this folder and public GitHub remote selected.
- Versioned release created after the package contents and license notices are complete.
