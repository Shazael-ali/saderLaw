import {
  DefineFormOutput,
  InitialValues,
  Model,
  ModelRule,
  ModelRules,
  ModelStructure,
  ModelStructures,
  Structure,
} from "../types";
import { Field } from "./field";
import { FieldDescription } from "./field-description";
import { Form } from "./form";
import { RuleDescription } from "./rule-description";

export const defineForm = <Item = {}, Property extends string = string>(
  structure: Structure<Item, Property>,
  rules?: ModelRules
): DefineFormOutput<Property, Item> => {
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
    return new Form<Property, Item>(fields, inputData, initialValues, rules);
  };
};
