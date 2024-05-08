/**
 * video.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, May 8, 2024 at 02:52 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/video.vue"
import bootstrap from "../bootstrap/video"

const app = createApp("video", AppComponent)
bootstrap(app)
app.mount()
