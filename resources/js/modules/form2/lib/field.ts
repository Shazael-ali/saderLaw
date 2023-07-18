import { Rule } from "./rule";
import { Base } from "@/lib/base";
import { EventDispatcher } from "@/lib/event-dispatcher";
import { Form } from "./form";
import { ComponentInternalInstance, getCurrentInstance, ref, Ref } from "vue";
import { createPrivateField } from "@/lib/private";
import { RequiredRule } from "../rules/required";

type Events = {
  create: EventDispatcher<{ sender: Field }>;
  beforeValidate: EventDispatcher<{ sender: Field }>;
  afterValidate: EventDispatcher<{ sender: Field; valid: boolean }>;
  beforeUpdate: EventDispatcher<{ sender: Field }>;
  afterUpdate: EventDispatcher<{ sender: Field }>;
  beforeError: EventDispatcher<{ sender: Field; message: string }>;
  afterError: EventDispatcher<{ sender: Field; message: string }>;
  touched: EventDispatcher<{ sender: Field }>;
  blured: EventDispatcher<{ sender: Field }>;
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
const [getName, setName] = createPrivateField<Field, string>("");
const [getLabel, setLabel] = createPrivateField<Field, string>("");
const [getHint, setHint] = createPrivateField<Field, undefined | string>(
  undefined
);
const [getHelp, setHelp] = createPrivateField<Field, undefined | string>(
  undefined
);
const [component, setComponent] = createPrivateField<
  Field,
  ComponentInternalInstance | null
>(null);

const runBeforeUpdate = (context: Field, originalContext: any = null) => {
  if (!originalContext) {
    originalContext = context;
  }
  context.events.beforeUpdate.dispatch({ sender: originalContext });
  if (context.hasOwnProperty("parent") && context["parent"]) {
    runBeforeUpdate(context["parent"], originalContext);
  }
};

const runAfterUpdate = (context: Field, originalContext: any = null) => {
  if (!originalContext) {
    originalContext = context;
  }
  context.events.afterUpdate.dispatch({ sender: originalContext });
  if (context.hasOwnProperty("parent") && context["parent"]) {
    runAfterUpdate(context["parent"], originalContext);
  }
};

export class Field extends Base<Events> {
  constructor(name: string, label: string, hint?: string, help?: string) {
    super();
    setName(this, name);
    setLabel(this, label);
    setHint(this, hint);
    setHelp(this, help);
    setErrors(this, ref<string[] | undefined>(undefined));
    setComponent(this, getCurrentInstance());
    this.events.create.dispatch({ sender: this });
  }

  get name(): string {
    return getName(this);
  }

  get label(): string {
    return getLabel(this);
  }

  get hint(): undefined | string {
    return getHint(this);
  }

  get help(): undefined | string {
    return getHelp(this);
  }

  update(value: any) {
    runBeforeUpdate(this);
    this.silentUpdate(value);
    if (touch(this)) {
      this.validate();
    }
    runAfterUpdate(this);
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
          this.rules.filter(
            (rule) => rule instanceof RequiredRule && rule.isEnable
          ).length > 0
            ? `<strong class="required text-danger" title="${this.label} is required">*</strong>`
            : ""
        }
    `;
  }

  validate(): Promise<boolean> {
    return new Promise(async (resolve) => {
      this.events.beforeValidate.dispatch({ sender: this });
      this.emptyErrors();
      let validate = true;
      for (let rule of rules(this)) {
        const { valid, field, message } = await rule.runValidation();
        validate = validate && valid;
        if (!validate && message) {
          this.events.beforeError.dispatch({ sender: this, message });
          this.addError(message);
          this.events.afterError.dispatch({ sender: this, message });
        }
      }
      this.events.afterValidate.dispatch({ sender: this, valid: validate });
      this.forceUpdate();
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

  get errors(): undefined | string[] {
    return errors(this).value;
  }

  forceUpdate() {
    component(this)?.proxy?.$forceUpdate?.();
  }

  get hasErrors(): boolean {
    return (this.errors?.length ?? 0) > 0;
  }

  toString(): string {
    return JSON.stringify(
      {
        name: this.name,
        label: this.label,
        value: this.value,
        hint: this.hint,
        help: this.help,
      },
      null,
      2
    );
  }
}
