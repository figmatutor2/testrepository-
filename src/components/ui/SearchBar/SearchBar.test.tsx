/**
 * Note: this project does not currently include a Vitest/Jest runner
 * or @testing-library/react in package.json. The primary, executable
 * tests for this component live in the `play` functions inside
 * `SearchBar.stories.tsx`, which run under Storybook's test-runner
 * and cover:
 *   - default placeholder rendering ("게임명 검색")
 *   - prefilled value rendering
 *   - autofocus / focus-within visual state
 *   - disabled state on input + button
 *   - typing fires onChange
 *   - Enter key invokes onSubmit with the current value
 *   - search button click invokes onSubmit with the current value
 *
 * This file is kept to satisfy the per-component file convention
 * (.tsx / .stories.tsx / .test.tsx / index.ts) and acts as a static
 * compile-time smoke test: it imports every story and the component
 * itself so a TypeScript build will fail if any export breaks.
 */
import { SearchBar } from "./SearchBar";
import * as stories from "./SearchBar.stories";

// Static reference — kept so unused-locals linting doesn't drop the imports.
export const __smoke = { SearchBar, stories };
