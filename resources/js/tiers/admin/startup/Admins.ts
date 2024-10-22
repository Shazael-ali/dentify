/**
 * Admins.vue Startup File
 *
 * @project Dentify GMBH
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, October 22, 2024 at 10:26 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Admins.vue"
import bootstrap from "../bootstrap/Admins"

const app = createApp("admins", AppComponent)
bootstrap(app)
app.mount()
