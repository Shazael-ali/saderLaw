import { Field } from "./lib/field";
import { Form } from "./lib/form";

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
  
  export type ModelRules = {rules?: () => {}};
  
  export type Structure<Item = {}, Property extends string = string> =
    ModelStructures<Item, Property> & ModelRules;
  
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
