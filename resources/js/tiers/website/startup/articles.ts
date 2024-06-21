/**
 * articles.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, June 21, 2024 at 12:16 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/articles.vue"
import bootstrap from "../bootstrap/articles"

const app = createApp("articles", AppComponent)
bootstrap(app)
app.mount()
