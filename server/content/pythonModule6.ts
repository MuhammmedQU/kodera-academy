import { compilePedagogicalModule, type ModuleContentBundle } from './pedagogicalBuilder.js';
import { module6LessonsPartA } from './pythonModule6a.js';
import { module6LessonsPartB } from './pythonModule6b.js';

/** Module 6 (Functions: def, parameters/arguments, return, scope, lambda, recursion, module project). */
export const PY_M6_MODULE_ID = '20000000-0000-4000-8000-000000000007';

export function buildPythonModule6(): ModuleContentBundle {
  return compilePedagogicalModule([
    ...module6LessonsPartA(PY_M6_MODULE_ID),
    ...module6LessonsPartB(PY_M6_MODULE_ID),
  ]);
}
