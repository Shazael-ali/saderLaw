import { ToastController } from "@/modules/bootstrap/controllers/toast-controller"
import { h } from "vue"
import type { ToastColor } from "../types"

const createToast = async (
	title: string,
	message?: string,
	color: null | ToastColor = null,
	position = "bottom-end",
) => {
	const toast = await ToastController(
		{
			position,
			color,
			title,
			autohide: true,
			delay: 7000,
		},
		{
			...(message
				? {
						default: () => h("p", { innerHTML: message, class: "m-0" }, []),
				  }
				: {}),
		},
	)
	toast.open()
	return toast
}

export const toast = async (
	title: string,
	message?: string,
	position = "bottom-end",
) => {
	return await createToast(title, message, null, position)
}

export const primaryToast = async (
	title: string,
	message?: string,
	position = "bottom-end",
) => {
	return await createToast(title, message, "primary", position)
}

export const secondaryToast = async (
	title: string,
	message?: string,
	position = "bottom-end",
) => {
	return await createToast(title, message, "secondary", position)
}

export const infoToast = async (
	title: string,
	message?: string,
	position = "bottom-end",
) => {
	return await createToast(title, message, "info", position)
}

export const successToast = async (
	title: string,
	message?: string,
	position = "top-center",
) => {
	return await createToast(title, message, "success", position)
}

export const warningToast = async (
	title: string,
	message?: string,
	position = "bottom-center",
) => {
	return await createToast(title, message, "warning", position)
}

export const dangerToast = async (
	title: string,
	message?: string,
	position = "bottom-center",
) => {
	return await createToast(title, message, "danger", position)
}

export const lightToast = async (
	title: string,
	message?: string,
	position = "bottom-end",
) => {
	return await createToast(title, message, "light", position)
}

export const darkToast = async (
	title: string,
	message?: string,
	position = "bottom-end",
) => {
	return await createToast(title, message, "dark", position)
}
