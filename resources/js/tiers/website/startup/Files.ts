/**
 * Files.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, April 17, 2025 at 02:22 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Files.vue"
import bootstrap from "../bootstrap/Files"

const app = createApp("files", AppComponent)
bootstrap(app)
app.mount()
