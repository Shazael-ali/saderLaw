import { Base } from "@/lib/base";
import { FieldValue } from "../types";

export class Field<V extends unknown = unknown> extends Base {
  constructor(
    public name: string,
    public label: string,
    public value: V,
    public rules?: string
  ) {
    super();
  }
}
