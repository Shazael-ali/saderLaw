import { Field } from "./field";
import { Form } from "./form";

export type ModelStructure<Property extends string = string> = {
  name: string;
  label: string;
  hint?: string;
  help?: string;
  value: InputValue<Property>;
};

export type ModelStructures<Property extends string = string> = {
  [property in Property]: ModelStructure<Property>;
};

export type Rules = () => {}

export type Model<Property extends string = string> = {
  [property in keyof ModelStructure<Property>]: Field;
};

export type InputData<Property extends string = string> = {
  [property in Property]: any;
};

export type InputValue<Property extends string = string> = (
  inputData?: InputData<Property>
) => any;

export type InitialValues<Property extends string = string> = {
  [property in Property]: InputValue<Property>;
};

export type DefineFormOutput<Property extends string = string> = (
  inputData?: InputData
) => Form<Property>;

export const defineForm = <Property extends string = string>(
  structure: ModelStructures<Property>
): DefineFormOutput<Property> => {
  const createFields = (): [Model<Property>, InitialValues<Property>] => {
    const fields = {} as Model<Property>;
    const initialValues = {} as InitialValues<Property>;
    Object.keys(structure).forEach((property: string) => {
      const item = structure[property] as ModelStructure;
      fields[property] = new Field(item.name, item.label, item.hint, item.help);
      initialValues[property] = item.value;
    });

    return [fields, initialValues];
  };

  return (inputData: InputData = {}) => {
    const [fields, initialValues] = createFields();
    return new Form<Property>(fields, inputData, initialValues);
  };
};
