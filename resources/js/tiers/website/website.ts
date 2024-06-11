/**
 * website.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, July 10, 2023 at 11:49 AM GMT+3
 *
 */

import "@scss/tiers/website/website.scss"
import "@/native"
import { DataList } from "../../modules/form/lib/model"
import Mark from "mark.js"
;(() => {
	function main() {
		if (document.body.classList.contains("publication")) {
			highlightPublication()
		}
		if (
			document.body.classList.contains("article") ||
			document.body.classList.contains("news-insight")
		) {
			highlightArticle()
		}
	}

	document.addEventListener("readystatechange", async (event: any) => {
		if (event.target.readyState === "complete") {
			// (await import("@/modules/theme"))?.initTheme?.()
			main()
		}
	})
})()

function highlightPublication() {
	const marks = document.querySelectorAll(".tags-list .marks")
	const content = document.querySelector(".content-view")
	if (content) {
		const element: any = content.shadowRoot?.querySelector("div")

		marks.forEach((mark) => {
			mark.addEventListener("click", (e: any) => {
				const name = e.target.dataset.name
				const instance = new Mark(element as any)
				instance.unmark()
				instance.mark(name)
			})
		})
	}
}

function highlightArticle() {
	const marks = document.querySelectorAll(".tags-list .marks")
	const content = document.querySelector(".content")

	if (content) {
		const element: any = content
		marks.forEach((mark) => {
			mark.addEventListener("click", (e: any) => {
				const name = e.target.dataset.name
				const instance = new Mark(element as any)
				instance.unmark()
				instance.mark(name)
			})
		})
	}
}
