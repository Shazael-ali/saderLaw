/**
 * Search.vue Startup File
 *
 * @project Sader Law
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, January 16, 2024 at 10:32 AM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Search.vue"
import bootstrap from "../bootstrap/Search"

const app = createApp("search", AppComponent)
bootstrap(app)
app.mount()
