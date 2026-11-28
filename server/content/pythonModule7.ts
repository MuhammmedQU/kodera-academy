import { compilePedagogicalModule, type ModuleContentBundle } from './pedagogicalBuilder.js';
import { module7LessonsPartA } from './pythonModule7a.js';
import { module7LessonsPartB } from './pythonModule7b.js';

/** Module 7 (Modules & Standard Library, Local Environment & Custom Modules, File I/O, Exceptions & Debugging). */
export const PY_M7_MODULE_ID = '20000000-0000-4000-8000-000000000008';

export function buildPythonModule7(): ModuleContentBundle {
  return compilePedagogicalModule([
    ...module7LessonsPartA(PY_M7_MODULE_ID),
    ...module7LessonsPartB(PY_M7_MODULE_ID),
  ]);
}
