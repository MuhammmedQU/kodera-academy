import { compilePedagogicalModule, type ModuleContentBundle } from './pedagogicalBuilder.js';
import { module5LessonsPartA } from './pythonModule5a.js';
import { module5LessonsPartB } from './pythonModule5b.js';

/** Module 5 (Collections: lists, list operations, tuples, sets, dicts, nested structures). */
export const PY_M5_MODULE_ID = '20000000-0000-4000-8000-000000000006';

export function buildPythonModule5(): ModuleContentBundle {
  return compilePedagogicalModule([
    ...module5LessonsPartA(PY_M5_MODULE_ID),
    ...module5LessonsPartB(PY_M5_MODULE_ID),
  ]);
}
