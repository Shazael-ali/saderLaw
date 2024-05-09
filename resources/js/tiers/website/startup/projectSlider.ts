/**
 * projectSlider.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, May 9, 2024 at 09:15 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/projectSlider.vue"
import bootstrap from "../bootstrap/projectSlider"

const app = createApp("projectslider", AppComponent)
bootstrap(app)
app.mount()
