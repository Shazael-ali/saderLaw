import {
  Model,
  InitialValues,
  ModelRules,
  ModelRule,
  FieldRule,
} from "../types";
import { reactive, UnwrapNestedRefs } from "vue";
import { Field } from "./field";

export class Form<Property extends string = string, Item = {}> implements Iterable<Field> {
  public model: UnwrapNestedRefs<Model<Property>>;
  private _rules: ModelRules<Property>;
  private _errors?: { [property in Property]: string[] } = undefined;

  constructor(
    model: Model<Property>,
    public inputData: Item | undefined,
    public initialValues: InitialValues<Property, Item>
  ) {
    this.model = reactive(model);
    this._prepareModel();
  }

  public [Symbol.iterator]() {
		let i = -1
    const fields = Object.values(this.model);
		return {
			next: function () {
				i++
				return {
					done: fields.length === i,
					value: fields.at(i),
				}
			}.bind(this),
		}
	}

  private _prepareModel() {
    Object.keys(this.initialValues).forEach((property: string) => {
      this.model[property].assignForm(this);
      this.model[property].update(this.initialValues[property](this.inputData));
    });
  }

  applyRules(rules: ModelRules<Property>) {
    rules.forEach((ruleDef: ModelRule<Property>) => {
      if (!Array.isArray(ruleDef[0])) {
        ruleDef[0] = [ruleDef[0]];
      }
      ruleDef[0].forEach((fieldCallback: FieldRule<Property>) => {
        const field = fieldCallback(this.model as Model<Property>);
        const Cls = ruleDef[1] as any;
        Cls.assign(field);
      });
    });
  }

  get rules(): undefined | ModelRules<Property> {
    return this._rules;
  }

  validate(): Promise<boolean> {
    this._errors = undefined;
    return new Promise(async (resolve) => {
      let validate = true;
      for (let field of Object.values(this.model)) {
        const valid = await field.validate();
        validate = validate && valid;
        if (!validate && !valid) {
          if (!this._errors) {
            this._errors = {} as any;
          }
          if (this._errors) {
            this._errors[field.name] = field.errors;
          }
        }
      }
      resolve(validate);
    });
  }

  get data(): any {
    return Object.values(this.model).reduce((list: any, field: Field) => {
      list[field.name] = field.value;
      return list;
    }, {});
  }

  get errors(): undefined | { [property in Property]: string[] } {
    return this._errors;
  }
}
