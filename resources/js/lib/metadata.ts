let _initData: any = null;

type Metadata = any;

function decodeData(): any {
  if (!_initData) {
    const z = Math.pow(2, 3) + 2;
    const t = Math.pow(2, 1);
    const m = z * t * 5 + Math.pow(10, 2);
    const n = [78, 80, 101, 82, 102, 90, 91]
      .map((x) => String.fromCharCode(m - x))
      .join("");
    const d = window;
    const q = d[n];
    const res = JSON.parse(
      window.atob(
        q
          .map((value: any, i: any) =>
            i > 0 ? String.fromCharCode(q.slice(0, 1).shift() - value) : null
          )
          .filter((x: any) => x !== null)
          .join("")
      )
    );
    _initData = res;
  }
  return _initData;
}

export function metadata(): Metadata {
  return decodeData();
}
