/**
 * popup.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, April 17, 2024 at 04:54 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/popup.vue"
import bootstrap from "../bootstrap/popup"

const app = createApp("popup", AppComponent)
bootstrap(app)
app.mount()
