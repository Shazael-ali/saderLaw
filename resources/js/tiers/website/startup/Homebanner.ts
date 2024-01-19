/**
 * Homebanner.vue Startup File
 *
 * @project Sader Law
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, January 16, 2024 at 04:56 PM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Homebanner.vue"
import bootstrap from "../bootstrap/Homebanner"

const app = createApp("homebanner", AppComponent)
bootstrap(app)
app.mount()
