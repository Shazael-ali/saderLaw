/**
 * people.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, April 29, 2024 at 11:40 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/people.vue"
import bootstrap from "../bootstrap/people"

const app = createApp("people", AppComponent)
bootstrap(app)
app.mount()
