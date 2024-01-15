/**
 * Content.vue Startup File
 *
 * @project Sader Law
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, January 15, 2024 at 03:51 PM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Content.vue"
import bootstrap from "../bootstrap/Content"

const app = createApp("content", AppComponent)
bootstrap(app)
app.mount()
