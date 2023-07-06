import {
  DataList,
  Fields,
  FormDescriptor,
  FormWrapper,
  NewForm,
} from "../types";
import { Form } from "../lib/form";
import { Field } from "../lib/field";
import { reactive, ref, computed, ComputedRef } from 'vue';
import { FieldsWrapper } from "../types";

export const defineForm = <T extends string = string>(
  descriptor: FormDescriptor<T>
): Form<T> => {
  return new Form((data?: DataList) => {
    let fields: any = {} as Fields<T>;
    for (const key in descriptor) {
      const value = descriptor[key].value(data);
      fields[key] = new Field<typeof value>(
        descriptor[key].name,
        descriptor[key].label,
        value,
        descriptor[key].rules
      );
    }
    return fields;
  });
};

// export const defineModel = <T extends string = string>(form: Form<T>) => {

//   console.log(form);

  // type Model<T> = ComputedRef<T | null>
	// type NewModel = (initData?: DataList) => void
	// type DestroyModel = () => void

  // const modelRef: any = ref<null | Fields<T>>(null);

  // const newModel = (data?: DataList) => {
  //   form.newModel(data);
  //   modelRef.value = () => form.fields;
  // };

  // const destroyModel = () => {
  //   form.destroyModel();
  //   modelRef.value = null;
  // };

  // const model = computed<T | null>(() => {
	// 	return modelRef.value ? (modelRef.value() as T) : null
	// })

  // const out: [Model<T>, NewModel, DestroyModel] = [
	// 	model,
	// 	newModel,
	// 	destroyModel,
	// ]

	// return out
// };

// export const newModel = <T extends string = string>(
//   form: Form<T>,
//   data: DataList
// ): [null | FieldsWrapper<T>, () => void] => {
//   form.newModel(data);
//   return [form.fields, form.destroyModel];
// };
