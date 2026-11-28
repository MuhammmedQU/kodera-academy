import { compilePedagogicalModule, type ModuleContentBundle } from './pedagogicalBuilder.js';
import { module3LessonsPartA } from './pythonModule3a.js';
import { module3LessonsPartB } from './pythonModule3b.js';

/** Module 3 (strings, booleans/logic, nested conditions). New module row, restricted (is_public = false). */
export const PY_M3_MODULE_ID = '20000000-0000-4000-8000-000000000005';

export function buildPythonModule3(): ModuleContentBundle {
  return compilePedagogicalModule([
    ...module3LessonsPartA(PY_M3_MODULE_ID),
    ...module3LessonsPartB(PY_M3_MODULE_ID),
  ]);
}
