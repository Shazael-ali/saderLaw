import {
  CreateFormOutput,
  InitialValues,
  Model,
  FormReady,
  ModelStructure,
  Structure,
  HasOneStructure,
  isModelStructure,
} from "../types";
import { Field } from "./field";
import { Form } from "./form";

export const createForm = <Item = {}, Property extends string = string>(
  structure: Structure<Item, Property>
): CreateFormOutput<Property, Item> => {
  const createFields = (
    inputData?: Item
  ): [Model<Property>, InitialValues<Property, Item>, any] => {
    const fields = {} as Model<Property>;
    const relations = {};
    const initialValues = {} as InitialValues<Property, Item>;
    Object.keys(structure).forEach((property: string) => {
      const item = structure[property] as
        | ModelStructure<Item>
        | Structure<Item>
        | Array<Structure<Item>>
        | (() => Structure<Item>);
      // check is field
      if (isModelStructure<Item>(item)) {
        fields[property] = new Field(
          item.name,
          item.label,
          item.hint,
          item.help
        );
        initialValues[property] = item.value;
      }
      // check is has one relation
      else if (typeof item === "object") {
        relations[property] = createForm<Item>(
          item as Structure<Item, Property>
        )(inputData?.[property] ?? undefined);
      }
      // check is has fixed many relations
      else if (Array.isArray(item)) {
        relations[property] = item?.map((itm) =>
          createForm<Item>(itm as Structure<Item, Property>)(
            inputData?.[property] ?? undefined
          )
        );
      }
      // check is has unlimited many relations
      else if (typeof item === "function") {
        // todo...
      }
    });

    return [fields, initialValues, relations];
  };

  return (inputData?: Item): {[property in keyof typeof fields]: (typeof fields)[property]} & Form<keyof typeof fields, Item> => {
    const [fields, initialValues, relations] = createFields(inputData);
    const form = new Form<keyof typeof fields, Item>(
      fields,
      inputData,
      initialValues,
      relations
    );
    return new Proxy(form, {
      get(target: Form<Property, Item>, p: string | symbol, receiver: any) {
        if (!Object.hasOwn(target, p)) {
          if (Object.hasOwn(target.model, p)) {
            return Reflect.get(target.model, p, receiver);
          } else if (Object.hasOwn(target.relations, p)) {
            return Reflect.get(target.relations, p, receiver);
          }
        }
        if (p === "model") {
          return target[p];
        }
        return Reflect.get(target, p, receiver);
      },
    }) as {[property in keyof typeof fields]: (typeof fields)[property]} & Form<keyof typeof fields, Item>;
  };
};

export const defineReady = <Item = {}, Property extends string = string>(
  structure: Structure<Item, Property>,
  callback: FormReady<Item, Property>
) => {
  return callback;
};
