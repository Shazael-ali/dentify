/**
 * File.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, February 20, 2025 at 12:04 PM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/File.vue"
import bootstrap from "../bootstrap/File"

const app = createApp("file", AppComponent)
bootstrap(app)
app.mount()
