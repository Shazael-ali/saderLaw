/**
 * form.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, May 24, 2024 at 03:46 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/form.vue"
import bootstrap from "../bootstrap/form"

const app = createApp("form", AppComponent)
bootstrap(app)
app.mount()
