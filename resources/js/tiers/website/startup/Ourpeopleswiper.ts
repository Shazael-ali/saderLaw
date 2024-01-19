/**
 * Ourpeopleswiper.vue Startup File
 *
 * @project Sader Law
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, January 17, 2024 at 04:05 PM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Ourpeopleswiper.vue"
import bootstrap from "../bootstrap/Ourpeopleswiper"

const app = createApp("ourpeopleswiper", AppComponent)
bootstrap(app)
app.mount()
