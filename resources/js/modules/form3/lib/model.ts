import { Base } from "@/lib/base";
import { createPrivateField } from "@/lib/private";
import { Field } from "./field";

export const [fields, setFields] = createPrivateField<
  Model,
  Record<string, Field>
>({});

export class Model extends Base {
  constructor() {
    super("@/modules/form3/lib/Model");
  }

  addField<Property extends string = string>(
    property: Property
  ): Field<Property> {
    const field = new Field<Property>(property);
    setFields(this, (value) => {
      value[property] = field;
      return value;
    });
    return field;
  }

  get fields(): Record<string, Field> {
    return fields(this);
  }
}

export function createModel(): Model {
  return new Model();
}
