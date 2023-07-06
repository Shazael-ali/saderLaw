import { Base } from "@/lib/base";

export class Field extends Base {
  constructor(
    public name: string,
    public label: string,
    public value: unknown,
    public rules?: string
  ) {
    super();
  }

  validate(): Promise<boolean> {
    return new Promise((resolve) => {
      resolve(true);
    });
  }
}

let t: number = 0;

class XCls {
  constructor(public time: number) {}

  static get instance() {
    return new this(++t);
  }

  print() {
    console.log(this.time);
  }
}

const X = XCls.instance;

X.print();
X.print();
X.print();
X.print();
X.print();
