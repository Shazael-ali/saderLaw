/**
 * splider.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Saturday, April 27, 2024 at 11:23 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/splider.vue"
import bootstrap from "../bootstrap/splider"

const app = createApp("splider", AppComponent)
bootstrap(app)
app.mount()
