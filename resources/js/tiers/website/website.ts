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
;(() => {
	function main() {
		const video = document.getElementById("home-video") as HTMLVideoElement
		const playButton = document.getElementById(
			"home-play-btn",
		) as HTMLButtonElement
		if (playButton) {
			playButton.addEventListener("click", () => {
				if (video.paused) {
					// If video is paused, play it
					video.play()
					playButton.classList.add("btn-fade")
				}
			})
		}
		video.addEventListener("ended", () => {
			playButton.classList.remove("btn-fade")
		})
	}

	document.addEventListener("readystatechange", async (event: any) => {
		if (event.target.readyState === "complete") {
			// (await import("@/modules/theme"))?.initTheme?.()
			main()
		}
	})
})()
