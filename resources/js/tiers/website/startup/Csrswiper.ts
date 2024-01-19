/**
 * Csrswiper.vue Startup File
 *
 * @project Sader Law
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, January 19, 2024 at 04:56 PM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Csrswiper.vue"
import bootstrap from "../bootstrap/Csrswiper"

const app = createApp("csrswiper", AppComponent)
bootstrap(app)
app.mount()
