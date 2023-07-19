import { Rule } from "../lib/rule";

export class RequireRule extends Rule {
  init() {
    this.className = "@/modules/form2/rules/RequireRule";
  }

  get defaultMessage(): string {
    return "{attribute} is Required";
  }
  validate(): Promise<boolean> {
    return new Promise((resolve) => {
      resolve(![null, undefined, ""].includes(this.field.value?.trim?.()));
    });
  }
}

export const require = RequireRule.__invoke();
