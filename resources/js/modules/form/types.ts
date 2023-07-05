import { Field } from "./lib/field";
import { UnwrapNestedRefs } from "vue";
import { Form } from "./lib/form";

export type FormDescriptorField = {
  name: string;
  label: string;
  value: unknown;
  rules?: string;
};

export type FormDescriptor<T extends string = string> = {
  [Property in T]: FormDescriptorField;
};

export type Fields<T extends string> = { [P in T]: Field };

export type FormWrapper<T extends string> = [UnwrapNestedRefs<Fields<T>>, Form];
