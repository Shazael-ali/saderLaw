import { Field } from './field';
import { Ref, UnwrapNestedRefs, reactive, ref } from 'vue';

type FormDescriptorField = {
  name: string;
  label: string;
  value: unknown;
  validation?: string;
};

type FormDescriptor<T extends string = string> = {
    [Property in T]: FormDescriptorField
}

type Form<K extends string> = { [P in K]: Field };

export const createForm = <T extends string>(
  descriptor: FormDescriptor<T>
): UnwrapNestedRefs<Form<T>> => {
  let out = {} as Form<T>;
  for (const key in descriptor) {
    out[key] = new Field(
      descriptor[key].name,
      descriptor[key].label,
      descriptor[key].value,
      descriptor[key].validation
    );
  }
  return reactive<Form<T>>(out);
};
