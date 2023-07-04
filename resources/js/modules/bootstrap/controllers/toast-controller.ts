import Toast from "../components/Toast.vue";
import type { Expose, Props } from "../components/Toast.vue";
import { createComponent } from "@/lib/create-component";


export const ToastController = createComponent<Props, Expose>(Toast)
