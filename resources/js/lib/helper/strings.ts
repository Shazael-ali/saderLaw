import { random } from "./numbers";

export const autoId = (prefix: string = "id") => {
  return `${prefix}-${random(1000, 9999)}-${random(100000, 999999)}-${random(
    1000,
    9999
  )}-${random(1000000, 9999999)}-${random(1000, 9999)}-${random(
    10000000,
    99999999
  )}`;
};
