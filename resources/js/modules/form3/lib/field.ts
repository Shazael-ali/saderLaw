import { Base } from "@/lib/base";
import { createPrivateField } from "@/lib/private";

const [property, setProperty] = createPrivateField<Field, string>(undefined);
const [name, setName] = createPrivateField<Field, string>(undefined);
const [label, setLabel] = createPrivateField<Field, undefined | string>(
  undefined
);
const [hint, setHint] = createPrivateField<Field, undefined | string>(
  undefined
);
const [help, setHelp] = createPrivateField<Field, undefined | string>(
  undefined
);

export class Field<Property extends string = string> extends Base {
  constructor(public property: Property) {
    super("@/modules/form3/lib/Field");
    setProperty(this, property);
    setName(this, property);
  }

  get proeprty(): string {
    return property(this);
  }

  setName(value: any): this {
    setName(this, value);
    return this;
  }

  get name(): string {
    return name(this);
  }

  setLabel(value: any): this {
    setLabel(this, value);
    return this;
  }

  get label(): undefined | string {
    return label(this);
  }

  setHint(value: any): this {
    setHint(this, value);
    return this;
  }

  get hint(): undefined | string {
    return hint(this);
  }

  setHelp(value: any): this {
    setHelp(this, value);
    return this;
  }

  get help(): undefined | string {
    return help(this);
  }
}
