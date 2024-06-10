/**
 * latestNews.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Saturday, June 8, 2024 at 11:27 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/latestNews.vue"
import bootstrap from "../bootstrap/latestNews"

const app = createApp("latestnews", AppComponent)
bootstrap(app)
app.mount()
