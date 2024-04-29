/**
 * swiper.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Saturday, April 27, 2024 at 12:16 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/swiper.vue"
import bootstrap from "../bootstrap/swiper"

const app = createApp("swiper", AppComponent)
bootstrap(app)
app.mount()
