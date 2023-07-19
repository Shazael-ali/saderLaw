import { Base } from "@/lib/base";
import { EventDispatcher } from "@/lib/event-dispatcher";
import { Field } from "./field";
import { createPrivateField } from "@/lib/private";
import { isPromise } from "@/lib/helper/functions";

const [message, setMessage] = createPrivateField<Rule, string>();
const [skipOnEmpty, setSkipOnEmpty] = createPrivateField<Rule, boolean>(false);
const [enabled, setEnable] = createPrivateField<Rule, boolean>(true);

export abstract class Rule extends Base {
  constructor(public field: Field) {
    super("@/modules/form2/lib/Rule");
  }

  abstract get defaultMessage(): string;
  abstract validate(): Promise<boolean>;

  enable(value: boolean) {
    setEnable(this, value);
    return this;
  }

  get enabled(): boolean {
    return enabled(this);
  }

  skipOnEmpty(): this {
    setSkipOnEmpty(this, true);
    return this;
  }

  get skipedOnEmpty(): boolean {
    return skipOnEmpty(this);
  }

  public message(message: string | any[] | ((rule: this) => string)): this {
    let msg: any = null;
    if (typeof message === "string") {
      msg = message;
    } else if (Array.isArray(message)) {
      const [obj, method] = message;
      msg = obj[method](this);
    } else if (typeof message === "function") {
      msg = message(this);
    }
    if (isPromise(msg)) {
      msg.then((m: string) => {
        setMessage(this, m);
      });
    } else {
      setMessage(this, msg);
    }
    return this;
  }

  public createErrorMessage(name: string) {
    return (message(this) ?? this.defaultMessage).replace(
      new RegExp("{attribute}", "gm"),
      name
    );
  }

  execute(): void {}

  runValidation(): Promise<{
    valid: boolean;
    field: Field;
    message: string | null;
  }> {
    return new Promise(async (resolve) => {
      let valid: boolean = true;
      let message: string | null = null;
      if (this.enabled) {
        this.execute();
        valid = await this.validate();
        if (!valid) {
          message = this.createErrorMessage(this.field.label);
        }
      }
      resolve({ valid, field: this.field, message });
    });
  }

  static __invoke<T extends Rule>(this: new (field: Field) => T) {
    return (...fields: Field[]) => {
      const rules: T[] = [];
      fields.forEach((field) => {
        const rule = new this(field);
        field.assignRule(rule);
        rules.push(rule);
      });
      return new RuleCollection(rules) as T;
    };
  }
}

function RuleCollection<T extends Rule>(rules: T[]) {
  // collect properties and methods
  let properties = new Set<string>();
  let currentObj = rules[0];
  do {
    Object.getOwnPropertyNames(currentObj).map((item) => properties.add(item));
  } while ((currentObj = Object.getPrototypeOf(currentObj)));

  // apply properties and methods
  [...properties.keys()].forEach((key) => {
    if (typeof rules[0][key] === "function") {
      this[key] = (...args) => {
        rules.forEach((rule) => {
          rule[key](...args);
        });
      };
    } else {
      this[key] = rules[0][key];
    }
  });
}
