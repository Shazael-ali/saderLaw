import { Model, InitialValues, ModelRules } from "../types";
import { reactive, UnwrapNestedRefs } from "vue";
import { Field } from "./field";

export class Form<Property extends string = string, Item = {}> {
  public model: UnwrapNestedRefs<Model<Property>>;

  constructor(
    model: Model<Property>,
    public inputData: Item | undefined,
    public initialValues: InitialValues<Property, Item>,
    public rules?: ModelRules
  ) {
    this.model = reactive(model);
    this._prepareModel();
  }

  private _prepareModel() {
    Object.keys(this.initialValues).forEach((property: string) => {
      this.model[property].assignForm(this);
      this.model[property].update(this.initialValues[property](this.inputData));
    });
  }

  validate(): Promise<boolean> {
    return new Promise((resolve) => {
      let valid = true;
      Object.values(this.model).forEach(async (field: Field) => {
        valid = valid && (await field.validate());
      });
      resolve(valid);
    });
  }

  get data(): any {
    return Object.values(this.model).reduce((list: any, field: Field) => {
      list[field.name] = field.value;
      return list;
    }, {});
  }
}
