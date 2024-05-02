/**
 * testing.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, April 30, 2024 at 02:13 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/testing.vue"
import bootstrap from "../bootstrap/testing"

const app = createApp("testing", AppComponent)
bootstrap(app)
app.mount()
