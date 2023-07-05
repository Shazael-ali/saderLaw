import { Base } from "@/lib/base";
import { createPrivateField } from "@/lib/private";
import { Field } from "./field";
import { FormDescriptor, Fields } from '../types';

// const [fields, setFields] = createPrivateField<Form, {[p in string]: Field}>({});

export class Form<T extends string = string> extends Base {
  private _fields: Fields<T> = {} as Fields<T>;

  constructor(descriptor: FormDescriptor<T>) {
    super();
    this.createFields(descriptor);
  }

  private createFields(descriptor: FormDescriptor<T>) {
    let out: any = {};
    for (const key in descriptor) {
      out[key] = new Field(
        descriptor[key].name,
        descriptor[key].label,
        descriptor[key].value,
        descriptor[key].rules
      );
    }
    // setFields(this, out);
    this._fields = out;
  }

  get fields(): Fields<T> {
    // return fields(this);
    return this._fields;
  }
}
