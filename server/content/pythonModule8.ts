import { compilePedagogicalModule, type ModuleContentBundle } from './pedagogicalBuilder.js';
import { module8LessonsPartA } from './pythonModule8a.js';
import { module8LessonsPartB } from './pythonModule8b.js';

/** Module 8 (Basic Algorithms & Problem Solving, OOP Classes/Objects/Constructors, Encapsulation/Inheritance/Polymorphism). */
export const PY_M8_MODULE_ID = '20000000-0000-4000-8000-000000000009';

export function buildPythonModule8(): ModuleContentBundle {
  return compilePedagogicalModule([
    ...module8LessonsPartA(PY_M8_MODULE_ID),
    ...module8LessonsPartB(PY_M8_MODULE_ID),
  ]);
}
