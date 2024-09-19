<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { onUnmounted } from "vue";
import { ProductTableModel } from "./product-table-model";
import RepeaterInput from "@/modules/form/components/RepeaterInput.vue";
import StringInput from "@/modules/form/components/StringInput.vue";
import ImageInput from "@/modules/upload/components/form/ImageInput.vue";

type Props = {
  data?: any;
};

const { data = {} } = defineProps<Props>();

const [model, newModel, destroyModel] = createModel(ProductTableModel);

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
  <div v-if="model" class="row pb-4 m-3 border">
    <div class="mt-4">
      <RepeaterInput
        :field="model.headers"
        :layout="[
          [
            {
              name: 'title',
              label: 'Title',
              type: 'string',
              attributes: { placeholder: 'Title' },
            },
            {
              name: 'cols',
              label: 'Columns',
              type: 'string',
              defaultValue: '1',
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
            },
            {
              name: 'cols',
              label: 'Columns',
              type: 'string',
              defaultValue: '1',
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
              props: {
                layout: [
                  [
                    {
                      name: 'title',
                      label: 'Title',
                      type: 'string',
                      attributes: { placeholder: 'Title' },
                    },
                    {
                      name: 'cols',
                      label: 'Columns',
                      type: 'string',
                      defaultValue: '1',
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
