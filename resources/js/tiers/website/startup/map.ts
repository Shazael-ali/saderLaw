/**
 * map.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, May 30, 2024 at 04:54 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/map.vue"
import bootstrap from "../bootstrap/map"

const app = createApp("map", AppComponent)
bootstrap(app)
app.mount()
