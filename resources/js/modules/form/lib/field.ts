import { Base } from "@/lib/base";
import { DataList } from "../types";

export class Field extends Base {
  public _value: unknown;

  constructor(
    public name: string,
    public label: string,
    private _initValue: unknown,
    public rules?: string
  ) {
    super();
    this._value = JSON.parse(JSON.stringify(_initValue));
  }

  get initialValue(): unknown {
    return this._initValue;
  }

  get value(): unknown {
    return this._value;
  }

  set value(newValue: unknown) {
    this._value = newValue;
  }
}
