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
    <div>
      <RepeaterInput
        :field="model.composition"
        :layout="[
          [
            {
              name: 'title',
              label: 'Title',
              type: 'string',
              attributes: { placeholder: 'Title' },
            },
          ],
        ]"
      />
    </div>
    <div class="mt-4">
      <RepeaterInput
        :field="model.technicalData"
        :layout="[
          [
            {
              name: 'title',
              label: 'Title',
              type: 'string',
              attributes: { placeholder: 'Title' },
            },
            {
              name: 'value',
              label: 'Value',
              type: 'string',
              attributes: { placeholder: 'Value' },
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
              attributes: { placeholder: 'Title' },
            },
            {
              name: 'cols',
              label: 'Cols',
              type: 'string',
              attributes: { placeholder: 'Cols' },
              props: {
                field: model.cols,
              },
            },
          ],
        ]"
      />
    </div>
    <div class="mt-4">
      <RepeaterInput
        :field="model.tables"
        :layout="[
          [
            {
              name: 'blocks',
              label: 'Blocks',
              type: 'repeater',
              props: {
                layout: [
                  [
                    {
                      name: 'height',
                      label: 'Height',
                      type: 'string',
                    },
                    {
                      name: 'block',
                      label: 'Block',
                      type: 'repeater',
                      props: {
                        layout: [
                          [
                            {
                              name: 'rows',
                              label: 'Rows',
                              type: 'repeater',
                              props: {
                                layout: [
                                  [
                                    {
                                      name: 'columnTitle',
                                      label: 'Column Title',
                                      type: 'string',
                                      attributes: {
                                        placeholder: 'Column Title',
                                      },
                                    },
                                    {
                                      name: 'columns',
                                      label: 'Columns',
                                      type: 'string',
                                      attributes: {
                                        placeholder: 'Columns',
                                      },
                                      props: {
                                        field: model.cols,
                                      },
                                    },
                                  ],
                                ],
                              },
                            },
                          ],
                        ],
                      },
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
