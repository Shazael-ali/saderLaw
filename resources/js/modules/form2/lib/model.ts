import {
  CreateFormOutput,
  InitialValues,
  Model,
  FormRules,
  ModelStructure,
  Structure,
} from "../types";
import { Field } from "./field";
import { Form } from "./form";

export const createForm = <Item = {}, Property extends string = string>(
  structure: Structure<Item, Property>,
  rules?: FormRules<Item, Property>
): CreateFormOutput<Property, Item> => {
  const createFields = (): [Model<Property>, InitialValues<Property, Item>] => {
    const fields = {} as Model<Property>;
    const initialValues = {} as InitialValues<Property, Item>;
    Object.keys(structure).forEach((property: string) => {
      const item = structure[property] as ModelStructure<Item>;
      fields[property] = new Field(item.name, item.label, item.hint, item.help);
      initialValues[property] = item.value;
    });

    return [fields, initialValues];
  };

  return (inputData?: Item) => {
    const [fields, initialValues] = createFields();
    const form = new Form<Property, Item>(fields, inputData, initialValues);
    if (rules) {
      rules(form);
    }
    return form;
  };
};

export const defineForm = <Item = {}, Property extends string = string>(
  fields: Structure<Item, Property>
) => {
  return {
    defineRules: (callback: FormRules<Item, Property>) => {
      return callback;
    },
    defineReady: (callback: (form: Form<Property, Item>) => void) => {
      return callback;
    },
  };
};
