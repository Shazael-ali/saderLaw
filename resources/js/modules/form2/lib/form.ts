import { Model, InitialValues } from "./model";
import { reactive, UnwrapNestedRefs } from "vue";

export class Form<Property extends string = string, Item = {}> {
  public model: UnwrapNestedRefs<Model<Property>>;

  constructor(
    model: Model<Property>,
    public inputData: Item | undefined,
    public initialValues: InitialValues<Property, Item>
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
}
