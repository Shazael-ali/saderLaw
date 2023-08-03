import { Field } from "./field";
import { Model, createModel, fields } from "./model";

export function define(callback: (model: Model) => void) {
  const model = createModel();
  const proxy = new Proxy(model, {
    get(target: Model, prop: string, receiver: any) {
      if (!Object.hasOwn(target, prop)) {
        console.log(prop);
        if (Object.hasOwn(target.fields, prop)) {
          
          return Reflect.get(target.fields, prop, receiver);
        }
      }
      return Reflect.get(target, prop, receiver);
    },
  });
  callback(proxy);
}
