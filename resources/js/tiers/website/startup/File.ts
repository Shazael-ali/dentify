/**
 * File.vue Startup File
 *
 * @project Dentify
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, August 27, 2024 at 12:44 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/File.vue"
import bootstrap from "../bootstrap/File"

const app = createApp("file", AppComponent)
bootstrap(app)
app.mount()
