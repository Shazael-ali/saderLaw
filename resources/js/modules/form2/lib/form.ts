import { Model, InputData, InitialValues } from "./model";
import { reactive, UnwrapNestedRefs } from "vue";

export class Form<Property extends string = string> {
  public model: UnwrapNestedRefs<Model<Property>>;

  constructor(
    model: Model<Property>,
    public inputData: InputData = {},
    public initialValues: InitialValues<Property>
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
