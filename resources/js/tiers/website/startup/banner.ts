/**
 * banner.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, April 18, 2024 at 12:38 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/banner.vue"
import bootstrap from "../bootstrap/banner"

const app = createApp("banner", AppComponent)
bootstrap(app)
app.mount()
