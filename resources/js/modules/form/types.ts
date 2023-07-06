import { Field } from "./lib/field";
import { UnwrapNestedRefs } from "vue";
import { Form } from "./lib/form";

export type DataList = {
  [Property in string]: any;
};

export type FieldValue = (data?: DataList) => unknown;

export type EntityFields<T extends string = string> = {
  [Property in T]: Field;
};

export type FormDescriptorField = {
  name: string;
  label: string;
  value: FieldValue;
  rules?: string;
};

export type FormDescriptor<T extends string = string> = {
  [Property in T]: FormDescriptorField;
};

export type Fields<T extends string> = { [P in T]: Field };
export type FieldsWrapper<T extends string> = UnwrapNestedRefs<Fields<T>>;

export type FormWrapper<T extends string> = [UnwrapNestedRefs<Fields<T>>, Form];



export type NewForm<F> = (initData: DataList) => F;
