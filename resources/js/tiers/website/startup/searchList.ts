/**
 * searchList.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Sunday, June 9, 2024 at 08:35 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/searchList.vue"
import bootstrap from "../bootstrap/searchList"

const app = createApp("searchlist", AppComponent)
bootstrap(app)
app.mount()
