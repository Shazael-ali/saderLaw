export type Field = {
  name: string;
  label: string;
  sortable?: boolean;
  searchable?: boolean;
  visible?: boolean;
  fitable?: boolean;
};

export type Fields = Array<Field>;

export type FetchCallbackArgs = {
  page: number;
  perPage: number;
  filter: any;
  sort: string;
};

export type FetchCallback<T> = (args: FetchCallbackArgs) => Promise<T[]>;
