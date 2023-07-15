import { Field } from "./field";
import { Form } from "./form";

export type ModelStructure = {
  name: string;
  label: string;
  hint?: string;
  help?: string;
};

export type ModelStructures<Property extends string = string> = {
  [property in Property]: ModelStructure;
};

export type Model<Property extends string = string> = {
  [property in Property]: Field;
};

export type InputData = { [property in string]: any };

export type DefineFormOutput<Property extends string = string> = (
  inputData?: InputData
) => Form<Property>;

export const defineForm = <Property extends string = string>(
  structure: ModelStructures<Property>
): DefineFormOutput<Property> => {
  const fields = {} as Model<Property>;
  Object.keys(structure).forEach((property: string) => {
    const item = structure[property];
    fields[property] = new Field(item.name, item.label, item.hint, item.help);
  });

  return (inputData: InputData = {}) => {
    return new Form<Property>(fields, inputData);
  };
};
