import { ModelRule, Model, FieldRule } from '../types';
import { Field } from "./field";
import { Rule } from "./rule";

export class RuleDescription<Property extends string = string> {
  private _rule: typeof Rule;
  private _fields: Array<FieldRule<Property>> = [];
  private _callback?: (rule: Rule) => void = (rule: Rule) => {};

  rule(value: typeof Rule): this {
    this._rule = value;
    return this;
  }

  field(field: (model: Model<Property>) => Field): this {
    this._fields.push(field);
    return this;
  }

  callback(value: (rule: Rule) => void): this {
    this._callback = value;
    return this;
  }

  toConfig(): ModelRule<Property> {
    return [this._fields, this._rule, this._callback] as ModelRule<Property>;
  }
}
