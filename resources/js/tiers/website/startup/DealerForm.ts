/**
 * DealerForm.vue Startup File
 *
 * @project Dentify
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Saturday, August 31, 2024 at 06:33 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/DealerForm.vue"
import bootstrap from "../bootstrap/DealerForm"

const app = createApp("dealerform", AppComponent)
bootstrap(app)
app.mount()
