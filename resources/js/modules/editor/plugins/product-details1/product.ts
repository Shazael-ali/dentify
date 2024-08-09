import { App, createApp, ComponentPublicInstance } from "vue";
import Product from "./Product.vue";

export default class product {
  appInstance: any;
  data: any;

  constructor({ api, config, data, block }) {
    this.data = data;
  }

  static get toolbox() {
    return {
      title: "Product",
    };
  }

  render() {
    const container: HTMLElement = document.createElement("div");
    const app: App<Element> = createApp(Product, { data: this.data });
    this.appInstance = app.mount(container);
    return container;
  }

  async save(blockContent) {
    // const valid = await this.appInstance?.validate();
    // if (valid) {
    return { ...this.appInstance?.form() };
    // }
    // dangerToast('Error','Invalid Form Data')
    return {};
  }
}
