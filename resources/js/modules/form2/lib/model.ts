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

// export const createStructure = <Item = {}>(
//   ...fields: Array<ModelStructure<Item>>
// ) => {
//   const records = fields.reduce(
//     (list: ModelStructures<Item>, item: ModelStructure<Item>) => {
//       list[item?.property ?? item.name] = item;
//       return list;
//     },
//     {}
//   );
//   type properties = keyof typeof records;
//   return ():Structure<Item, properties>  => records;
// };

export const defineFormDescription = <
  Item = {},
  Property extends string = string
>(): [
  (callback: (descriptor: FieldDescription<Item, Property>) => void) => void,
  () => ModelStructures<Item, Property>,
  (callback: (descriptor: RuleDescription) => void) => void,
  () => Array<ModelRule>
] => {
  let list: any = {};
  const addField = (
    callback: (descriptor: FieldDescription<Item, Property>) => void
  ): void => {
    const s = new FieldDescription<Item, Property>();
    callback(s);
    list = { ...list, ...s.toConfig() };
  };

  // const rules: ModelRules = (model) => [[model.name, Required]];

  const rules: any = [];
  const addRule = (callback: (descriptor: RuleDescription) => void): void => {
    const r = new RuleDescription();
    callback(r);
    rules.push(r.toConfig());
  };

  return [
    addField,
    () => list as ModelStructures<Item, Property>,
    addRule,
    () => rules as Array<ModelRule>,
  ];
};
