import { App, createApp, h, nextTick, ref } from "vue";
import ToastVue, { Expose, Props } from "../components/Toast.vue";
import { createComponent } from "@/lib/create-component";


export const ToastController = createComponent<Props, Expose>(ToastVue)

// export const ToastController = (props: Props = {}): Promise<Expose> => {
//   return new Promise<Expose>((resolve) => {
//     const mountEl = document.createElement("div");
//     document.body.appendChild(mountEl);
//     // let toast: App<Element> = createApp(ToastVue, {
//     //   ...props,
//     //   onOpen(e) {
//     //     console.log(e);
//     //     toast.mixin({
//     //       slots: {
//     //         default: () => h("div", "Hello World"),
//     //       },
//     //     });
//     //   },
//     //   onClose() {
//     //     mountEl?.parentNode?.removeChild?.(mountEl);
//     //     toast.unmount();
//     //   },
//     //   onInit(ins) {
//     //     // ins.slots.default = h("div", "Hello World");
//     //     console.log(ins);
//     //     // nextTick(() => {
//     //     //   resolve(ins.exposed);
//     //     // })

//     //   },
//     // });

//     const X = () => ({
//       template: `Component X {{$props.color}} : <slot></slot>`,
//     });

//     const toast: App<Element> = createApp(
//       {
//         components: { ToastVue },
//         // mounted() {
//         //   console.log(this.$refs);
//         // },
//         render() {
//           return h(
//             ToastVue,
//             { ...props, ref: "wrapper" },
//             // h("div", {}, "Hello World Text Message")
//             {
//               default: () => h("div", {}, "Hello World Text Message"),
//               title: () => h("h2", {}, "Title Here..."),
//             }
//           );
//         },
//         methods: {
//           open() {
//             this.$refs.wrapper.open();
//           },
//         },
//       },
//       {}
//     );
//     setTimeout(() => {
//       const instance = toast.mount(mountEl);
//       nextTick(() => {
//         resolve(instance as any);
//       });
//     }, 1000);
//   });
// };
