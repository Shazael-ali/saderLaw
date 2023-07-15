import { Model, InputData } from "./model";

export class Form<Property extends string = string> {
  constructor(public fields: Model<Property>, public inputData: InputData = {}) {}
}
