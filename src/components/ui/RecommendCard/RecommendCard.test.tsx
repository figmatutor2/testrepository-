/**
 * Note: this project's primary executable tests run via Storybook's
 * test-runner against `play` functions in *.stories.tsx. This file is
 * kept to satisfy the per-component file convention
 * (.tsx / .stories.tsx / .test.tsx / index.ts) and acts as a static
 * compile-time smoke test: it imports every story and the component
 * itself so a TypeScript build will fail if any export breaks.
 */
import { RecommendCard } from "./RecommendCard";
import * as stories from "./RecommendCard.stories";

// Static reference — kept so unused-locals linting doesn't drop the imports.
export const __smoke = { RecommendCard, stories };
