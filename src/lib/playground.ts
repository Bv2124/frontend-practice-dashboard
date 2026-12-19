import type { FileMap, ScenarioMeta } from './types';

/**
 * The "Try it" tab never contains the answer. For build-from-scratch questions it opens as a blank playground (only the
 * basic setup of the scenario's type); otherwise it opens on the authored starter. Either way the other one is a click away
 * ("Blank playground" / "Guided starter"), and the correct code is only ever shown in the Answer tab.
 */

/** Categories where you build the thing from nothing, so Try it opens blank. Everywhere else the exercise hands you
 *  something to work on (code whose output to predict, slow code to optimise, HTML to style, code under test, route
 *  handlers, fake APIs), so Try it opens on the authored starter and the Blank playground button is one click away. */
const BLANK_CATEGORIES = new Set(['react-machine-coding', 'custom-hooks', 'js-implementations', 'dsa-for-frontend']);
const BLANK_TYPES = new Set<ScenarioMeta['type']>(['react', 'react-ts', 'node', 'node-ts']);
/** Types that can offer a blank playground at all. */
const HAS_BLANK = new Set<ScenarioMeta['type']>(['react', 'react-ts', 'node', 'node-ts', 'static']);

export const hasBlankPlayground = (meta: ScenarioMeta): boolean => HAS_BLANK.has(meta.type);
export const startsBlank = (meta: ScenarioMeta): boolean => BLANK_TYPES.has(meta.type) && BLANK_CATEGORIES.has(meta.category);

/** The minimal setup for the scenario's type. Returns undefined when the type has no playground. */
export function blankFiles(meta: ScenarioMeta): FileMap | undefined {
  switch (meta.type) {
    case 'react':
      return {
        'App.js': `// Playground: build your solution here. Press Run (Ctrl+Enter) to see it in the preview.\nexport default function App() {\n  return <div className="App"></div>;\n}\n`,
        'styles.css': `/* Your styles. */\n`,
      };
    case 'react-ts':
      return {
        'App.tsx': `// Playground: build your solution here. Press Run (Ctrl+Enter) to see it in the preview.\nexport default function App() {\n  return <div className="App"></div>;\n}\n`,
        'styles.css': `/* Your styles. */\n`,
      };
    case 'node':
      return { [meta.entry ?? 'index.js']: `// Playground: write your code here and press Run (Ctrl+Enter).\n` };
    case 'node-ts':
      return { [meta.entry ?? 'index.ts']: `// Playground: write your code here and press Run (Ctrl+Enter). "Check types" runs the TypeScript compiler.\n\nexport {};\n` };
    case 'static':
      return {
        'index.html': `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Playground</title>\n    <link rel="stylesheet" href="/styles.css" />\n  </head>\n  <body>\n    <!-- Your markup. -->\n  </body>\n</html>\n`,
        'styles.css': `/* Your styles. */\n`,
      };
    default:
      return undefined;
  }
}
