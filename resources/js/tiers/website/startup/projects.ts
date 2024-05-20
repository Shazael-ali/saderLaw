/**
 * projects.vue Startup File
 *
 * @project SADER & ASSOCIATES
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Saturday, May 18, 2024 at 01:34 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/projects.vue"
import bootstrap from "../bootstrap/projects"

const app = createApp("projects", AppComponent)
bootstrap(app)
app.mount()
