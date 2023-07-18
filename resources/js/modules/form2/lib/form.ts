import {
  Model,
  InitialValues,
  ModelRules,
  ModelRule,
  FieldRule,
} from "../types";
import { reactive, Ref, UnwrapNestedRefs, ref } from "vue";
import { Field } from "./field";
import { createPrivateField } from "@/lib/private";

const [errors, setErrors] = createPrivateField<
  Form<any, any>,
  Ref<undefined | { [property in string]: string[] }>
>();

export class Form<Property extends string = string, Item = {}>
  implements Iterable<Field>
{
  public model: UnwrapNestedRefs<Model<Property>>;
  private _rules: ModelRules<Property>;

  constructor(
    model: Model<Property>,
    public inputData: Item | undefined,
    public initialValues: InitialValues<Property, Item>
  ) {
    this.model = reactive(model);
    setErrors(this, ref<string[] | undefined>(undefined));
    this._prepareModel();
  }

  public [Symbol.iterator]() {
    let i = -1;
    const fields = Object.values(this.model);
    return {
      next: function () {
        i++;
        return {
          done: fields.length === i,
          value: fields.at(i),
        };
      }.bind(this),
    };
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
    this.emptyErrors();
    return new Promise(async (resolve) => {
      let validate = true;
      for (let field of Object.values(this.model)) {
        const valid = await field.validate();
        validate = validate && valid;
        if (!validate && !valid) {
          this.addErrors(field.name, field.errors);
        }
      }
      console.log(errors(this))
      resolve(validate);
    });
  }

  get data(): any {
    return Object.values(this.model).reduce((list: any, field: Field) => {
      list[field.name] = field.value;
      return list;
    }, {});
  }

  emptyErrors() {
    setErrors(
      this,
      (err: Ref<undefined | { [property in string]: string[] }>) => {
        if (typeof err === "undefined") {
          err = ref<undefined | { [property in string]: string[] }>(undefined);
        } else {
          err.value = undefined;
        }
        return err;
      }
    );
  }

  addErrors(name: string, messages: string[]) {
    setErrors(
      this,
      (err: Ref<undefined | { [property in string]: string[] }>) => {
        if (!err.value) {
          err.value = {};
        }
        err.value[name] = messages;
        return err;
      }
    );
  }

  get errors(): undefined | { [property in Property]: string[] } {
    return errors(this).value as (undefined | { [property in Property]: string[] });
  }
}
