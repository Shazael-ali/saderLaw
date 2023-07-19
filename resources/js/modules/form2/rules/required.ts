import { Rule } from "../lib/rule";

export class RequiredRule extends Rule {
  get defaultMessage(): string {
    return "{attribute} is Required"
  }
  validate(): Promise<boolean> {
    return new Promise((resolve) => {
      resolve(![null, undefined, ""].includes(this.field.value?.trim?.()));
    });
  }
}

export const Required = RequiredRule.__invoke();
