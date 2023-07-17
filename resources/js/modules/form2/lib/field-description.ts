import { InputValue, ModelStructures } from '../types';

export class FieldDescription<Item = {}, Property extends string = string> {
  private _property: Property;
  private _name: string;
  private _label: string;
  private _hint: string;
  private _help: string;
  private _value: InputValue<Item>;

  property(value: Property): this {
    this._property = value;
    return this;
  }

  name(value: string): this {
    this._name = value;
    if (!this._property) {
      this.property(value as Property);
      this.label(value.toUpperCase());
    }
    return this;
  }

  label(value: string): this {
    this._label = value;
    return this;
  }

  hint(value: string): this {
    this._hint = value;
    return this;
  }

  help(value: string): this {
    this._help = value;
    return this;
  }

  value(value: InputValue<Item>): this {
    this._value = value;
    return this;
  }

  toConfig(): ModelStructures<Item, Property> {
    return {
      [this._property]: {
        name: this._name,
        label: this._label,
        hint: this._hint,
        help: this._help,
        value: this._value,
      },
    } as ModelStructures<Item, Property>;
  }
}
