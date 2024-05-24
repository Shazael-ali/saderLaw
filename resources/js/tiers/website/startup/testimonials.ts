/**
 * testimonials.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, May 24, 2024 at 09:21 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/testimonials.vue"
import bootstrap from "../bootstrap/testimonials"

const app = createApp("testimonials", AppComponent)
bootstrap(app)
app.mount()
