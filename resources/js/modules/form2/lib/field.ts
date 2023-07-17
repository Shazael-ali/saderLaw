import { Rule } from "./rule";
import { Base } from "@/lib/base";
import { EventDispatcher } from "@/lib/event-dispatcher";
import { Form } from "./form";
import { ref, Ref, UnwrapRef } from "vue";
import { createPrivateField } from "@/lib/private";

type Events = {
  create: EventDispatcher;
  beforeUpdate: EventDispatcher;
  afterUpdate: EventDispatcher;
  touched: EventDispatcher;
  blured: EventDispatcher;
};

const [errors, setErrors] = createPrivateField<
  Field,
  Ref<UnwrapRef<undefined | string[]>>
>(ref<string[] | undefined>(undefined));

export class Field extends Base<Events> {
  private _value: any;
  private _touch: boolean = false;
  private _blur: boolean = false;
  private _rules: Array<Rule> = [];
  private _form?: Form = undefined;

  constructor(
    public name: string,
    public label: string,
    public hint?: string,
    public help?: string
  ) {
    super();
    this.emptyErrors();
    this.events.create.dispatch({ sender: this });
  }

  update(value: any) {
    this.events.beforeUpdate.dispatch({ sender: this });
    this.silentUpdate(value);
    this.events.afterUpdate.dispatch({ sender: this });
  }

  silentUpdate(value: any) {
    this._value = value;
  }

  get value(): any {
    return this._value;
  }

  touch(e: any) {
    this._touch = true;
    this.events.touched.dispatch({ sender: this });
  }

  blur(e: any) {
    if (e.target.value) {
      this._blur = true;
    }
    if (this._blur) {
      this.validate();
    }

    this.events.blured.dispatch({ sender: this });
  }

  get touched(): boolean {
    return this._touch;
  }

  get blured(): boolean {
    return this._blur;
  }

  assignRule(rule: Rule) {
    this._rules.push(rule);
  }

  assignForm(form: Form) {
    this._form = form;
  }

  validate(): Promise<boolean> {
    this.emptyErrors();
    return new Promise(async (resolve) => {
      let validate = true;
      for (let rule of this._rules) {
        const { valid, field, message } = await rule.runValidation();
        validate = validate && valid;
        if (!validate && message) {
          this.addError(message);
        }
      }
      resolve(validate);
    });
  }

  emptyErrors() {
    const err = errors(this);
    err.value = undefined;
    setErrors(this, err);
  }

  addError(message: string) {
    const err = errors(this);
    if (!err.value) {
      err.value = [];
    }
    err.value.push(message);
    setErrors(this, err);
  }

  get errors(): Ref<UnwrapRef<undefined | string[]>> {
    return errors(this);
  }
}
