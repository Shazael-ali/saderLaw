import { DefinitionFields, DataList, ModelUnwraper, Model } from "../types";
import { Field } from "../lib/field";
import { reactive } from "vue";

export const defineManager = <P extends string = string>(
  definitionFields: DefinitionFields<P>
): {
  newModel: (data?: DataList) => ModelUnwraper<P>;
  validate: () => Promise<boolean>;
} => {
  const createNewFields = (
    definitionFields: DefinitionFields,
    data?: DataList
  ) => {
    const model = {} as Model<P>;
    for (let key in definitionFields) {
      const item = definitionFields[key];
      const value = item.value(data);
      model[key] = new Field(
        item.name,
        item.label,
        value,
        item?.hint
      );
    }
    return model;
  };

  const newModel = <K>(data?: DataList): ModelUnwraper<P> => {
    return reactive(createNewFields(definitionFields, data));
  };

  const validate = (): Promise<boolean> => {
    return new Promise((resolve) => {
      resolve(true);
    });
  };

  const out: {
    newModel: (data?: DataList) => ModelUnwraper<P>;
    validate: () => Promise<boolean>;
  } = {
    newModel,
    validate,
  };

  return out;
};
