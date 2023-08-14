/**
 * Settings.vue Startup File
 *
 * @project Tiqmo
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, August 4, 2023 at 08:46 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Settings.vue"
import bootstrap from "../bootstrap/Settings"

const app = createApp("settings", AppComponent)
bootstrap(app)
app.mount()
