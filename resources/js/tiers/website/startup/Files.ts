/**
 * Files.vue Startup File
 *
 * @project Dentify
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, August 27, 2024 at 09:21 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Files.vue"
import bootstrap from "../bootstrap/Files"

const app = createApp("files", AppComponent)
bootstrap(app)
app.mount()
