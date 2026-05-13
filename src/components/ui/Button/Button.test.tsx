/**
 * Note: this project does not currently include a Vitest/Jest runner.
 * The primary, executable tests for this component live in the `play`
 * functions inside `Button.stories.tsx`, which run under Storybook's
 * test-runner.
 *
 * This file is kept to satisfy the per-component file convention
 * (.tsx / .stories.tsx / .test.tsx / index.ts) and acts as a static
 * compile-time smoke test: it imports every story and the component
 * itself so a TypeScript build will fail if any export breaks.
 */
import { Button } from "./Button";
import * as stories from "./Button.stories";

// Static reference — kept so unused-locals linting doesn't drop the imports.
export const __smoke = { Button, stories };
