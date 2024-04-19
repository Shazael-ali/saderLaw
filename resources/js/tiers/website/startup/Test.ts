/**
 * Test.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, April 2, 2024 at 09:46 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Test.vue"
import bootstrap from "../bootstrap/Test"

const app = createApp("test", AppComponent)
bootstrap(app)
app.mount()
