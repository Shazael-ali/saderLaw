import { Base } from "@/lib/base";
import { FieldsWrapper, DataList, Fields } from "../types";
import { ComputedRef, ref, computed } from "vue";

export class Form<T extends string = string> extends Base {
  private _fields: null | Fields<T> = null;

  constructor(private _newInstance: (data?: DataList) => Fields<T>) {
    super();
  }

  toModel() {
    type M = Fields<T>;
    type Model = ComputedRef<M | null>;
    type NewModel = (initData?: DataList) => void;
    type DestroyModel = () => void;

    const modelRef: any = ref<null | Fields<T>>(null);

    const newModel = (data?: DataList) => {
      this._fields = this._newInstance(data);
      modelRef.value = () => this.fields;
    };

    const destroyModel = () => {
      this._fields = null;
      modelRef.value = null;
    };

    const model = computed<M | null>(() => {
      return modelRef.value ? (modelRef.value() as T) : null;
    });

    const out: [Model, NewModel, DestroyModel] = [
      model,
      newModel,
      destroyModel,
    ];

    return out;
  }

  // newModel(data?: DataList) {
  //   this._fields = this._newInstance(data);
  // }

  // destroyModel() {
  //   this._fields = null;
  // }

  get fields(): null | Fields<T> {
    return this._fields;
  }

  validate() {}

  get errors() {
    return {};
  }
}
