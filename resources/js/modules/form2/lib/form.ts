import { Model, InitialValues, Relation, RelationStructure } from "../types";
import { reactive, Ref, UnwrapNestedRefs, ref } from "vue";
import { Field } from "./field";
import { createPrivateField } from "@/lib/private";
import { EventDispatcher } from "@/lib/event-dispatcher";
import { Base } from "@/lib/base";

type Events = {
  beforeValidate: EventDispatcher<{ sender: Form<any, any> }>;
  afterValidate: EventDispatcher<{ sender: Form<any, any>; valid: boolean }>;
};

const [errors, setErrors] = createPrivateField<
  Form<any, any>,
  Ref<undefined | { [property in string]: string[] }>
>();
const [model, setModel] = createPrivateField<Form<any, any>, Model<any>>();
const [relation, setRelation] = createPrivateField<
  Form<any, any>,
  Relation<any>
>();

export class Form<Property extends string = string, Item = {}>
  extends Base<Events>
  implements Iterable<Field>
{
  constructor(
    model: Model<Property>,
    public inputData: Item | undefined,
    public initialValues: InitialValues<Property, Item>,
    public relations?: any
  ) {
    super("@/modules/form2/lib/Form");
    setModel(this, model);
    setErrors(this, ref<string[] | undefined>(undefined));
    this._prepareModel();
  }

  public [Symbol.iterator]<Field>() {
    let i = -1;
    const fields = Object.values(this.model) as Field[];
    return {
      next: function () {
        i++;
        return {
          done: fields.length === i,
          value: fields.at(i),
        };
      }.bind(this),
    };
  }

  get model(): Model<Property> {
    return model(this) as Model<Property>;
  }

  get reactiveModel(): UnwrapNestedRefs<Model<Property>> {
    return reactive(this.model);
  }

  private _prepareModel() {
    Object.keys(this.initialValues).forEach((property: string) => {
      this.model[property].assignForm(this);
      this.model[property].silentUpdate(
        this.initialValues[property](this.inputData)
      );
    });
  }

  validate(): Promise<boolean> {
    this.emptyErrors();
    return new Promise(async (resolve) => {
      this.events.beforeValidate.dispatch({ sender: this });
      let validate = true;
      for (let field of Object.values(this.model) as Field[]) {
        const valid = await field.validate();
        validate = validate && valid;
        if (!validate && !valid) {
          this.addErrors(field.name, field.errors);
        }
      }
      this.events.afterValidate.dispatch({ sender: this, valid: validate });
      resolve(validate);
    });
  }

  get data(): any {
    return (Object.values(this.model) as Field[]).reduce(
      (list: any, field: Field, index: number, original: any) => {
        list[field.name] = field.value;
        return list;
      },
      {}
    );
  }

  emptyErrors() {
    setErrors(
      this,
      (err: Ref<undefined | { [property in string]: string[] }>) => {
        if (typeof err === "undefined") {
          err = ref<undefined | { [property in string]: string[] }>(undefined);
        } else {
          err.value = undefined;
        }
        return err;
      }
    );
  }

  addErrors(name: string, messages: undefined | string[]) {
    setErrors(
      this,
      (
        err: Ref<undefined | { [property in string]: undefined | string[] }>
      ) => {
        if (!err.value) {
          err.value = {};
        }
        err.value[name] = messages;
        return err;
      }
    );
  }

  get errors(): undefined | { [property in Property]: string[] } {
    return errors(this).value as
      | undefined
      | { [property in Property]: string[] };
  }

  findField(name: string) {
    return Object.hasOwn(this.model, name) ? this.model[name] : null;
  }

  get primarykey(): any {
    return this.findField("id")?.value ?? null;
  }

  get isNewRecord(): boolean {
    return !this.primarykey;
  }

  addRelation<I = {}, P extends string = string>(
    structure: RelationStructure<I, P>
  ) {
    setRelation(this, (relations) => {
      if (structure.qty > 0) {
        if (typeof relations === "undefined") {
          relations = {};
        }
        if (structure.qty === 1) {
          const inputDataList = this.inputData as {
            [property in P]: I;
          };
          let inputData: undefined | I = undefined;
          if (
            inputDataList !== undefined &&
            Object.hasOwn(inputDataList, structure.property)
          ) {
            inputData = inputDataList[structure.property];
          }
          relations[structure.property] = structure.generator(inputData);
          // this.forceUpdate(relations[structure.property])
        } else if (structure.qty === Infinity) {
          // todo...
        } else {
          // todo...
        }
        relations = { ...relations, ...relation };
      }
      return relations;
    });
  }

  get relation(): Relation<any> {
    return relation(this);
  }

  forceUpdate(form: this){
    Object.values(form.model).forEach((field: any) => {
      field.forceUpdate();
    });
  }
}
