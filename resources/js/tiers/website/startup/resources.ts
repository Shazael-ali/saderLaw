/**
 * resources.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, June 10, 2024 at 10:02 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/resources.vue"
import bootstrap from "../bootstrap/resources"

const app = createApp("resources", AppComponent)
bootstrap(app)
app.mount()
