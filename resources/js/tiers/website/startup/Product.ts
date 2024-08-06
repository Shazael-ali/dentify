/**
 * Product.vue Startup File
 *
 * @project Dentify
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, August 6, 2024 at 11:32 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Product.vue"
import bootstrap from "../bootstrap/Product"

const app = createApp("product", AppComponent)
bootstrap(app)
app.mount()
