<script setup lang="ts">
import { defineProps } from "vue";
import Product from "./Product.vue";

const props = defineProps({
  products: {
    type: Array<Object>,
    required: true,
  },
});
</script>

<template>
  <div class="row products gx-4 gy-5">
    <Product
      v-for="(product, index) in products"
      :key="index"
      :product="product"
    />
  </div>
</template>
