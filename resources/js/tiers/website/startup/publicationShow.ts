/**
 * publicationShow.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, June 5, 2024 at 10:56 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/publicationShow.vue"
import bootstrap from "../bootstrap/publicationShow"

const app = createApp("publicationshow", AppComponent)
bootstrap(app)
app.mount()
