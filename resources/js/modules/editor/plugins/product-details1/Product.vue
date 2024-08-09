<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { onUnmounted } from "vue";
import { ProductModel } from "./product-model";
import RepeaterInput from "@/modules/form/components/RepeaterInput.vue";
import StringInput from "@/modules/form/components/StringInput.vue";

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
    <StringInput :field="model.title" @keydown.enter.stop />
    <div>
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
  </div>
</template>
