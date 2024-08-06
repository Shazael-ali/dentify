/**
 * Products.vue Startup File
 *
 * @project Dentify
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, August 6, 2024 at 11:53 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Products.vue"
import bootstrap from "../bootstrap/Products"

const app = createApp("products", AppComponent)
bootstrap(app)
app.mount()
