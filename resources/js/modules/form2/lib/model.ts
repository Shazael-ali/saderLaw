import { Field } from "./field";
import { Form } from "./form";

export type ModelStructure<Item = {}> = {
  name: string;
  label: string;
  hint?: string;
  help?: string;
  value: InputValue<Item>;
};

export type ModelStructures<Property extends string = string, Item = {}> = {
  [property in Property]: ModelStructure<Item>;
};

export type ModelRules = {rules?: () => {}};

export type Structure<Property extends string = string, Item = {}> =
  ModelStructures<Property, Item> & ModelRules;

export type Model<Property extends string = string> = {
  [property in Property]: Field;
};

export type InputValue<Item = {}> = (
  inputData?: Item
) => any;

export type InitialValues<Property extends string = string, Item = {}> = {
  [property in Property]: InputValue<Item>;
};

export type DefineFormOutput<Property extends string = string, Item = {}> = (
  inputData?: Item
) => Form<Property, Item>;

export const defineForm = <Item = {}, Property extends string = string>(
  structure: Structure<Property, Item>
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
    return new Form<Property, Item>(fields, inputData, initialValues);
  };
};
