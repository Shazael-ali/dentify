<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { onUnmounted } from "vue";
import { ProductModel } from "./product-model-images";
import RepeaterInput from "@/modules/form/components/RepeaterInput.vue";
import StringInput from "@/modules/form/components/StringInput.vue";
import ImageInput from "@/modules/upload/components/form/ImageInput.vue";

type Props = {
  data?: any;
};

const { data = {} } = defineProps<Props>();

const [model, newModel, destroyModel] = createModel(ProductModel);

newModel(data);

defineExpose({
  validate: () => model.value?.validate(),
  form: () => model.value?.data,
  messages: () => model.value?.errors,
});

onUnmounted(() => {
  destroyModel();
});
</script>

<template>
  <div v-if="model" class="row py-4 m-3 border">
    <div class="mt-4">
      <ImageInput :field="model.image" :accept="['image/png', 'image/jpeg']" />
    </div>
    <div class="mt-4">
      <StringInput :field="model.height" />
    </div>
    <div class="mt-4">
      <ImageInput :field="model.image2" :accept="['image/png', 'image/jpeg']" />
    </div>
    <div class="mt-4">
      <StringInput :field="model.height2" />
    </div>
    <div class="mt-4">
      <ImageInput :field="model.image3" :accept="['image/png', 'image/jpeg']" />
    </div>
    <div class="mt-4">
      <StringInput :field="model.height3" />
    </div>
  </div>
</template>
