/**
 * DealerForm.vue Startup File
 *
 * @project Dentify
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, March 20, 2025 at 10:18 AM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/DealerForm.vue"
import bootstrap from "../bootstrap/DealerForm"

const app = createApp("dealerform", AppComponent)
bootstrap(app)
app.mount()
