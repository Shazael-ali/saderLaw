import { Rule } from "../lib/rule";

export class Required extends Rule {
  validate(): Promise<boolean> {
    return new Promise((resolve) => {
      resolve(true);
    });
  }
}
