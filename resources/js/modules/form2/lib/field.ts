import { Rule } from "./rule";
import { Base } from "@/lib/base";
import { EventDispatcher } from "@/lib/event-dispatcher";
import { Form } from "./form";

type Events = {
  create: EventDispatcher;
  beforeUpdate: EventDispatcher;
  afterUpdate: EventDispatcher;
  touched: EventDispatcher;
  blured: EventDispatcher;
};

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

  touch() {
    this._touch = true;
    this.events.touched.dispatch({ sender: this });
  }

  blur() {
    this._blur = true;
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
    return new Promise((resolve) => {
      let valid = true;
      this._rules.forEach(async (rule: Rule) => {
        valid = valid && (await rule.validate());
      });
      resolve(valid);
    });
  }
}
