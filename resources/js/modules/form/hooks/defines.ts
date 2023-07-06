import { DefinitionFields, DataList, ModelUnwraper, Model } from "../types";
import { Field } from "../lib/field";
import { Base } from "@/lib/base";
import { UnwrapNestedRefs, reactive } from "vue";

export const defineManager = <P extends string = string>(
  definitionFields: DefinitionFields<P>
): {newModel: (data?: DataList) => ModelUnwraper<P>, validate: () => boolean} => {
  const createNewFields = (
    definitionFields: DefinitionFields,
    data?: DataList
  ) => {
    const model = {} as Model<P>;
    for (let key in definitionFields) {
      const item = definitionFields[key];
      const value = item.value(data);
      model[key] = new Field(item.name, item.label, value, item?.rules);
    }
    return model;
  };

  const newModel = (data?: DataList): ModelUnwraper<P> => {
    return reactive(createNewFields(definitionFields, data));
  };

  const validate = (): boolean => {
    return true;
  };

  const out: {newModel: (data?: DataList) => ModelUnwraper<P>, validate: () => boolean} = {
    newModel,
    validate,
  };

  return out;
};
