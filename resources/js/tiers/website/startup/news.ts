/**
 * news.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, April 25, 2024 at 04:36 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/news.vue"
import bootstrap from "../bootstrap/news"

const app = createApp("news", AppComponent)
bootstrap(app)
app.mount()
