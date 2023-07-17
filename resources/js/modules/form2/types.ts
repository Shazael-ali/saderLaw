import { Field } from "./lib/field";
import { Form } from "./lib/form";
import { Rule } from "./lib/rule";

export type ModelStructure<Item = {}> = {
  name: string;
  label: string;
  hint?: string;
  help?: string;
  value: InputValue<Item>;
};

export type ModelStructures<Item = {}, Property extends string = string> = {
  [property in Property]: ModelStructure<Item>;
};

export type Structure<
  Item = {},
  Property extends string = string
> = ModelStructures<Item, Property>;

export type Model<Property extends string = string> = {
  [property in Property]: Field;
};

export type FieldRule<Property extends string = string> = (
  model: Model<Property>
) => Field;

export type ModelRule<Property extends string = string, T extends Rule = Rule> =
  | [FieldRule<Property> | Array<FieldRule<Property>>, T]
  | [
      FieldRule<Property> | Array<FieldRule<Property>>,
      T,
      (rule: Rule) => void
    ];

export type ModelRules<Property extends string = string> = Array<
  ModelRule<Property>
>;

export type InputValue<Item = {}> = (inputData?: Item) => any;

export type InitialValues<Property extends string = string, Item = {}> = {
  [property in Property]: InputValue<Item>;
};

export type DefineFormOutput<Property extends string = string, Item = {}> = (
  inputData?: Item
) => Form<Property, Item>;
