/**
 * Note: this project does not currently include a Vitest/Jest runner
 * or @testing-library/react in package.json. The primary, executable
 * tests for this component live in the `play` functions inside
 * `Footer.stories.tsx`, which run under Storybook's test-runner
 * and cover:
 *   - landmark role + aria-label
 *   - rendering of all primary / secondary links
 *   - copyright caption text
 *   - href rendering for custom links
 *   - onClick invocation for button-style links
 *
 * This file is kept to satisfy the per-component file convention
 * (.tsx / .stories.tsx / .test.tsx / index.ts) and acts as a static
 * compile-time smoke test: it imports every story and the component
 * itself so a TypeScript build will fail if any export breaks.
 */
import { Footer } from "./Footer";
import * as stories from "./Footer.stories";

// Static reference — kept so unused-locals linting doesn't drop the imports.
export const __smoke = { Footer, stories };
