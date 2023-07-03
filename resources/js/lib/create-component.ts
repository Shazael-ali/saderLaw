import { App, createApp, h, nextTick, ref } from "vue";

export const createComponent = <
  Props extends Record<string, unknown>,
  Expose extends Record<string, unknown>
>(
  component: any
) => {
  return (props: Props, slots: any = {}): Promise<Expose> => {
    return new Promise<Expose>((resolve) => {
      const mountEl = document.createElement("div");
      document.body.appendChild(mountEl);
      const toast: App<Element> = createApp(
        {
          components: { component },
          mounted() {
            Object.keys(this.$refs.wrapper).forEach((name: string) => {
              this[name] = this.$refs.wrapper[name]
            });
          },
          render() {
            return h(component, { ...props, ref: "wrapper" }, slots);
          },
        },
        {}
      );
      const instance = toast.mount(mountEl);
      nextTick(() => {
        resolve(instance as any);
      });
    });
  };
};
