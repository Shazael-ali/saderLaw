import { Rule } from "./rule";
import { Base } from "@/lib/base";
import { EventDispatcher } from "@/lib/event-dispatcher";
import { Form } from "./form";
import { ref, Ref } from "vue";
import { createPrivateField } from "@/lib/private";
import { Required } from "../rules/required";

type Events = {
  create: EventDispatcher;
  beforeUpdate: EventDispatcher;
  afterUpdate: EventDispatcher;
  touched: EventDispatcher;
  blured: EventDispatcher;
};

const [errors, setErrors] = createPrivateField<
  Field,
  Ref<undefined | string[]>
>();
const [touch, setTouch] = createPrivateField<Field, boolean>(false);
const [blur, setBlur] = createPrivateField<Field, boolean>(false);
const [rules, setRules] = createPrivateField<Field, Rule[]>([]);
const [form, setForm] = createPrivateField<Field, undefined | Form>(undefined);
const [value, setValue] = createPrivateField<Field, any>(undefined);
const [name, setName] = createPrivateField<Field, string>("");
const [label, setLabel] = createPrivateField<Field, string>("");
const [hint, setHint] = createPrivateField<Field, string>("");
const [help, setHelp] = createPrivateField<Field, string>("");

export class Field extends Base<Events> {
  constructor(name: string, label: string, hint?: string, help?: string) {
    super();
    setName(this, name);
    setLabel(this, label);
    setHint(this, hint);
    setHelp(this, help);
    setErrors(this, ref<string[] | undefined>(undefined));
    this.events.create.dispatch({ sender: this });
  }

  get name(): string {
    return name(this);
  }

  get label(): string {
    return label(this);
  }

  get hint(): string {
    return hint(this);
  }

  get help(): string {
    return help(this);
  }

  update(value: any) {
    this.events.beforeUpdate.dispatch({ sender: this });
    this.silentUpdate(value);
    this.events.afterUpdate.dispatch({ sender: this });
  }

  silentUpdate(value: any) {
    setValue(this, value);
  }

  get value(): any {
    return value(this);
  }

  touch() {
    setTouch(this, true);
    this.events.touched.dispatch({ sender: this });
  }

  blur(e: any) {
    //if (e.target.value) {
    setBlur(this, true);
    //}
    if (blur(this)) {
      this.validate();
    }

    this.events.blured.dispatch({ sender: this });
  }

  get touched(): boolean {
    return touch(this);
  }

  get blured(): boolean {
    return blur(this);
  }

  assignRule(rule: Rule) {
    setRules(this, (rules: Rule[]) => {
      rules.push(rule);
      return rules;
    });
  }

  assignForm(form: Form) {
    setForm(this, form);
  }

  get form(): undefined | Form {
    return form(this);
  }

  get rules(): Rule[] {
    return rules(this);
  }

  get htmlLabel(): string {
    return `
        <span>${this.label}</span>
        ${
          this.rules.filter((rule) => rule instanceof Required && rule.isEnable)
            .length > 0
            ? `<strong class="required text-danger" title="${this.label} is required">*</strong>`
            : ""
        }
    `;
  }

  validate(): Promise<boolean> {
    this.emptyErrors();
    return new Promise(async (resolve) => {
      let validate = true;
      for (let rule of rules(this)) {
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
    setErrors(this, (err: Ref<undefined | string[]>) => {
      if (typeof err === "undefined") {
        err = ref<string[] | undefined>(undefined);
      } else {
        err.value = undefined;
      }
      return err;
    });
  }

  addError(message: string) {
    setErrors(this, (err: Ref<undefined | string[]>) => {
      if (!err.value) {
        err.value = [];
      }
      err.value.push(message);
      return err;
    });
  }

  get errors(): Ref<undefined | string[]> {
    console.log(errors(this));
    return errors(this);
  }
}
