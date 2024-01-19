/**
 * Offcanvas.vue Startup File
 *
 * @project Sader Law
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, January 17, 2024 at 11:43 AM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Offcanvas.vue"
import bootstrap from "../bootstrap/Offcanvas"

const app = createApp("offcanvas", AppComponent)
bootstrap(app)
app.mount()
