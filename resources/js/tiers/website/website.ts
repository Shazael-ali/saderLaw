/**
 * website.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, June 26, 2023 at 01:02 PM GMT+3
 *
 */

import { initTheme } from "@/lib/theme";
import "@scss/tiers/website/website.scss";

(() => {

	function main()
	{
		// TODO...
	}

	document.addEventListener("readystatechange", async (event: any) => {
		if (event.target.readyState === 'complete') {
			initTheme()
			main()
		}
	})

})()