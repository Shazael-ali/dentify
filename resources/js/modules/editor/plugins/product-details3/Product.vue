<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { onUnmounted } from "vue";
import { ProductModel } from "./product-model";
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
    <div>
      <StringInput :field="model.types" />
    </div>
    <div class="mt-4">
      <RepeaterInput
        :field="model.specs"
        :layout="[
          [
            {
              name: 'value',
              label: 'Value',
              type: 'string',
              attributes: { placeholder: 'Value', required: true },
            },
          ],
        ]"
      />
    </div>
    <div class="mt-4">
      <RepeaterInput
        :field="model.headers"
        :layout="[
          [
            {
              name: 'title',
              label: 'Title',
              type: 'string',
              attributes: { placeholder: 'Title', required: true },
            },
            {
              name: 'cols',
              label: 'Cols',
              type: 'string',
              attributes: { placeholder: 'Cols', required: true },
            },
          ],
        ]"
      />
    </div>
    <div class="mt-4">
      <RepeaterInput
        :field="model.subHeaders"
        :layout="[
          [
            {
              name: 'title',
              label: 'Title',
              type: 'string',
              attributes: { placeholder: 'Title', required: true },
            },
            {
              name: 'cols',
              label: 'Cols',
              type: 'string',
              attributes: { placeholder: 'Cols', required: true },
            },
          ],
        ]"
      />
    </div>
    <div class="mt-4">
      <RepeaterInput
        :field="model.rows"
        :layout="[
          [
            {
              name: 'row',
              label: 'Row',
              type: 'repeater',
              attributes: { placeholder: 'Row', required: true },
              props: {
                layout: [
                  [
                    {
                      name: 'title',
                      label: 'Title',
                      type: 'string',
                      attributes: { placeholder: 'Title', required: true },
                    },
                    {
                      name: 'cols',
                      label: 'Cols',
                      type: 'string',
                      attributes: { placeholder: 'Cols', required: true },
                    },
                  ],
                ],
              },
            },
          ],
        ]"
      />
    </div>
    <div class="mt-4">
      <ImageInput :field="model.image" :accept="['image/png', 'image/jpeg']" />
    </div>
    <div class="mt-4">
      <StringInput :field="model.diameter" />
    </div>
    <div class="mt-4">
      <StringInput :field="model.height" />
    </div>
  </div>
</template>
