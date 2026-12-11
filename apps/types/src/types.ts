import * as schema from "../../../packages/core/src/schema/types";

const types = Object.values(schema)
  .filter((value): value is new () => { __id?: number } => {
    return typeof value === "function";
  })
  .map((Type) => ({ Type, instance: new Type() }))
  .filter(({ instance }) => typeof instance.__id === "number")
  .map(({ Type, instance }) => ({ id: instance.__id, class: Type.name }))
  .sort((a, b) => a.id - b.id);

console.log(JSON.stringify(types, null, 2));
