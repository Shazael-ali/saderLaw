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

const InstantSearch = {
	highlight: function (container, highlightText) {
		var internalHighlighter = function (options) {
			var id = {
					container: "container",
					tokens: "tokens",
					all: "all",
					token: "token",
					className: "className",
					sensitiveSearch: "sensitiveSearch",
				},
				tokens = options[id.tokens],
				allClassName = options[id.all][id.className],
				allSensitiveSearch = options[id.all][id.sensitiveSearch]

			function checkAndReplace(
				node,
				tokenArr,
				classNameAll,
				sensitiveSearchAll,
			) {
				var nodeVal = node.nodeValue,
					parentNode = node.parentNode,
					i,
					j,
					curToken,
					myToken,
					myClassName,
					mySensitiveSearch,
					finalClassName,
					finalSensitiveSearch,
					foundIndex,
					begin,
					matched,
					end,
					textNode,
					span,
					isFirst

				for (i = 0, j = tokenArr.length; i < j; i++) {
					curToken = tokenArr[i]
					myToken = curToken[id.token]
					myClassName = curToken[id.className]
					mySensitiveSearch = curToken[id.sensitiveSearch]

					finalClassName = classNameAll
						? myClassName + " " + classNameAll
						: myClassName

					finalSensitiveSearch =
						typeof sensitiveSearchAll !== "undefined"
							? sensitiveSearchAll
							: mySensitiveSearch

					isFirst = true
					while (true) {
						if (finalSensitiveSearch) foundIndex = nodeVal.indexOf(myToken)
						else
							foundIndex = nodeVal.toLowerCase().indexOf(myToken.toLowerCase())

						if (foundIndex < 0) {
							if (isFirst) break

							if (nodeVal) {
								textNode = document.createTextNode(nodeVal)
								parentNode.insertBefore(textNode, node)
							} // End if (nodeVal)

							parentNode.removeChild(node)
							break
						} // End if (foundIndex < 0)

						isFirst = false

						begin = nodeVal.substring(0, foundIndex)
						matched = nodeVal.substring(foundIndex, foundIndex + myToken.length)

						if (begin) {
							textNode = document.createTextNode(begin)
							parentNode.insertBefore(textNode, node)
						} // End if (begin)

						span = document.createElement("span")
						span.className += finalClassName
						span.appendChild(document.createTextNode(matched))
						parentNode.insertBefore(span, node)

						nodeVal = nodeVal.substring(foundIndex + myToken.length)
					} // Whend
				} // Next i
			} // End Function checkAndReplace

			function iterator(p) {
				if (p === null) return

				var children = Array.prototype.slice.call(p.childNodes),
					i,
					cur

				if (children.length) {
					for (i = 0; i < children.length; i++) {
						cur = children[i]
						if (cur.nodeType === 3) {
							checkAndReplace(cur, tokens, allClassName, allSensitiveSearch)
						} else if (cur.nodeType === 1) {
							iterator(cur)
						}
					}
				}
			} // End Function iterator

			iterator(options[id.container])
		} // End Function highlighter
		internalHighlighter({
			container: container,
			all: {
				className: "highlighter",
			},
			tokens: [
				{
					token: highlightText,
					className: "highlight",
					sensitiveSearch: false,
				},
			],
		}) // End Call internalHighlighter
	}, // End Function highlight
}

;(() => {
	function main() {
		if (document.body.classList.contains("publication")) {
			highlightPublication()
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
