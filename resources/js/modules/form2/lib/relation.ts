import { Structure, RelationStructure } from '../types';
import { Form } from "./form";
import { createForm } from "./model";

export const has = <
  RItem = {},
  RProperty extends string = string,
  Item = {},
  Property extends string = string
>(
  qty: number,
  form: Form<Property, Item>,
  property: RProperty,
  description: Structure<RItem, RProperty>
) => {
  const relation: RelationStructure<RItem, RProperty> = {
    property,
    qty,
    generator: (inputData) => createForm<RItem, RProperty>(description)(inputData),
  };
  form.addRelation<RItem, RProperty>(relation);
};

export const hasOne = <
  RItem = {},
  RProperty extends string = string,
  Item = {},
  Property extends string = string
>(
  form: Form<Property, Item>,
  property: RProperty,
  description: Structure<RItem, RProperty>
) => {
  return has<RItem, RProperty, Item, Property>(1, form, property, description);
};

export const hasMany = <
  RItem = {},
  RProperty extends string = string,
  Item = {},
  Property extends string = string
>(
  form: Form<Property, Item>,
  property: RProperty,
  description: Structure<RItem, RProperty>
) => {
  return has<RItem, RProperty, Item, Property>(
    Infinity,
    form,
    property,
    description
  );
};
