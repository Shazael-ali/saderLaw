import { FormDescriptor, FormWrapper, Fields } from "../types";
import { Form } from "../lib/form";
import { UnwrapNestedRefs, reactive } from "vue";

export const defineForm = <T extends string = string>(
  descriptor: FormDescriptor<T>
): FormWrapper<T> => {
  const form = new Form(descriptor);

  return [reactive<Fields<T>>(form.fields), form];
};

// import { Field } from "../lib/field";
// import { UnwrapNestedRefs, reactive } from "vue";

// type FormDescriptorField = {
//   name: string;
//   label: string;
//   value: unknown;
//   rules?: string;
// };

// type FormDescriptor<T extends string = string> = {
//   [Property in T]: FormDescriptorField;
// };

// type Form<T extends string> = { [P in T]: Field };

// type FormWrapper<T extends string> = UnwrapNestedRefs<Form<T>>;

// export const defineForm = <T extends string>(
//   descriptor: FormDescriptor<T>
// ): FormWrapper<T> => {
//   let out = {} as Form<T>;
//   for (const key in descriptor) {
//     out[key] = new Field(
//       descriptor[key].name,
//       descriptor[key].label,
//       descriptor[key].value,
//       descriptor[key].rules
//     );
//   }
//   return reactive<Form<T>>(out);
// };

// export const validate = <T extends string>(
//   form: FormWrapper<T>
// ): Promise<boolean> => {
//   return new Promise((resolve) => {
//     resolve(true);
//   });
// };
