import { Base } from "@/lib/base";
import { Field } from "./field";

export abstract class Rule extends Base {
  constructor(public field: Field) {
    super();
  }

  abstract validate(): Promise<boolean>;
}
