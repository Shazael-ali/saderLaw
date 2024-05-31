/**
 * locationBanner.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, May 31, 2024 at 09:30 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/locationBanner.vue"
import bootstrap from "../bootstrap/locationBanner"

const app = createApp("locationbanner", AppComponent)
bootstrap(app)
app.mount()
