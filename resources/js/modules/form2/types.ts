import { Field } from "./lib/field";
import { Form } from "./lib/form";

export type ModelStructure<Item = {}> = {
  name: string;
  label: string;
  hint?: string;
  help?: string;
  value: InputValue<Item>;
};

// export type HasOneStructure<Item = {}, Property extends string = string> = {
//   [property in Property]?: Structure<Item>;
// }

// export type Exclude<T,U> = T extends (infer E) ? E : U;

// export type Structure<Item = {}, Property extends string = string> = StrucureField<Item,Property> & HasOneStructure<Item,Property>;
// export type Structure<Item = {}, Property extends string = string> = Exclude<StrucureField<Item,Property>, HasOneStructure<Item,Property>>;

export type Structure<Item = {}, Property extends string = string> = {
  [property in Property]: ModelStructure<Item> | Structure<Item> | Array<Structure<Item>> | (() => Structure<Item>);
}


export type Model<Property extends string = string> = {
  [property in Property]: Field;
};

export type RelationStructure<Item = {}, Property extends string = string> = {
  property: Property;
  qty: number;
  generator: (inputData?: Item) => Form<Property, Item>;
};

export type RelationStructures<Item = {}, Property extends string = string> = Array<RelationStructure<Item, Property>>;

export type Relation<Output, Property extends string = string> = {[property in Property]: Output}

// export type FormReady<Item = {}, Property extends string = string> = (
//   model: Form<Property, Item>
// ) => void;

export type FormReady<Item = {}, Property extends string = string> = (
  form: ({[property in keyof Property]: Field}) & Form<Property, Item>
) => void;

export type InputValue<Item = {}> = (inputData?: Item) => any;

export type InitialValues<Property extends string = string, Item = {}> = {
  [property in Property]: InputValue<Item>;
};

export type CreateFormOutput<Property extends string = string, Item = {}> = (
  inputData?: Item
) => Form<Property, Item>;

export function isModelStructure<Item>(object): object is ModelStructure<Item> {
  return "value" in object;
}
