/**
 * DealerForm.vue Startup File
 *
 * @project Dentify GMBH
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, October 22, 2024 at 10:26 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/DealerForm.vue"
import bootstrap from "../bootstrap/DealerForm"

const app = createApp("dealerform", AppComponent)
bootstrap(app)
app.mount()
