export class Field {
    constructor(
      public name: string,
      public label: string,
      public value: unknown,
      public validation?: string
    ) {}
  }
  