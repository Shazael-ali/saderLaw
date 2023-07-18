import {
  CreateFormOutput,
  InitialValues,
  Model,
  ModelRules,
  ModelStructure,
  Structure,
} from "../types";
import { Field } from "./field";
import { Form } from "./form";

export const createForm = <Item = {}, Property extends string = string>(
  structure: Structure<Item, Property>,
  rules?: ModelRules<Property>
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
      rules(form.model);
    }
    return form;
  };
};

export const defineRules = <Property extends string = string>(
  fields: Structure<any, Property>,
  rules: ModelRules<Property>
) => {
  return rules;
};

export const defineInit = <Item = {}, Property extends string = string>(
  fields: Structure<Item, Property>,
  callback: (form: Form<Property, Item>) => void
): ((form: Form<Property, Item>) => void) => {
  return callback;
};

export const defineFields = (callback: (fields: any) => void) => {
  const obj = {};

  class PreField {
    private _name: string;
    private _label: string;
    private _hint?: string;
    private _help?: string;

    constructor(public property: string | symbol) {
      this._name = property as string;
    }

    name(value: string) {
      this._name = value;
      return this;
    }

    label(value: string) {
      this._label = value;
      return this;
    }

    hint(value: string) {
      this._hint = value;
      return this;
    }

    help(value: string) {
      this._help = value;
      return this;
    }

    toField(): Field {
      return new Field(this._name, this._label, this._hint, this._help);
    }
  }

  const proxy = new Proxy(obj, {
    set(target: {}, prop: string | symbol, newValue: any, receiver: any) {
      return Reflect.set(target, prop, newValue, receiver);
    },
    get(target: {}, prop: string | symbol, receiver: any) {
      if (!Object.hasOwn(target, prop)) {
        target[prop] = new PreField(prop);
      }
      return Reflect.get(target, prop, receiver);
    },
  });

  callback(proxy);

  const unwrap = { ...proxy }

  const output = Object.keys(unwrap).reduce((list: any, name: string | symbol) => {
    list[name] = unwrap[name].toField();
    return list;
  }, {})

  return output as typeof output;
};
