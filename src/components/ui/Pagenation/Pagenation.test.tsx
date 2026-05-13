/**
 * Note: this project does not currently include a Vitest/Jest runner
 * or @testing-library/react in package.json. The primary, executable
 * tests for this component live in the `play` functions inside
 * `Pagenation.stories.tsx`, which run under Storybook's test-runner
 * and cover:
 *   - gameName / eventName rendering
 *   - active state aria-current attribute
 *   - onClick invocation
 *
 * This file is kept to satisfy the per-component file convention
 * (.tsx / .stories.tsx / .test.tsx / index.ts) and acts as a static
 * compile-time smoke test: it imports every story and the component
 * itself so a TypeScript build will fail if any export breaks.
 */
import { Pagenation } from "./Pagenation";
import * as stories from "./Pagenation.stories";

// Static reference — kept so unused-locals linting doesn't drop the imports.
export const __smoke = { Pagenation, stories };
