/**
 * search.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Sunday, June 9, 2024 at 08:35 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/search.vue"
import bootstrap from "../bootstrap/search"

const app = createApp("search", AppComponent)
bootstrap(app)
app.mount()
