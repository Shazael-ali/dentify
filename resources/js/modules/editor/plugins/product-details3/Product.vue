<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { onUnmounted } from "vue";
import { ProductModel } from "./product-model";
import RepeaterInput from "@/modules/form/components/RepeaterInput.vue";
import StringInput from "@/modules/form/components/StringInput.vue";
import ImageInput from "@/modules/upload/components/form/ImageInput.vue";
import TextInput from "@/modules/form/components/TextInput.vue";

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
  <div v-if="model" class="row m-3 pb-5 border">
    <div>
      <RepeaterInput
        :field="model.specs"
        :layout="[
          [
            {
              name: 'value',
              label: 'Value',
              type: 'string',
            },
          ],
        ]"
      />
    </div>
    <div class="mt-4">
      <StringInput :field="model.subTitle1" />
    </div>
    <div class="mt-4">
      <TextInput :field="model.description1" rows="6" />
    </div>
    <div class="mt-4">
      <RepeaterInput
        :field="model.details"
        :layout="[
          [
            {
              name: 'title',
              label: 'Title',
              type: 'string',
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
              name: 'table',
              label: 'Table',
              type: 'repeater',
              props: {
                sameRow: false,
                layout: [
                  [
                    {
                      name: 'supHeaders',
                      label: 'Sup Headers',
                      type: 'repeater',
                      props: {
                        layout: [
                          [
                            {
                              name: 'image',
                              label: 'Image',
                              type: 'image',
                              props: {
                                accept: ['image/png', 'image/jpeg'],
                              },
                            },
                          ],
                        ],
                      },
                    },
                    {
                      name: 'headers',
                      label: 'Headers',
                      type: 'repeater',
                      props: {
                        layout: [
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
                              defaultValue: 1,
                            },
                          ],
                        ],
                      },
                    },
                    {
                      name: 'subHeaders',
                      label: 'Sub Headers',
                      type: 'repeater',
                      props: {
                        layout: [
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
                              defaultValue: 1,
                            },
                          ],
                        ],
                      },
                    },
                    {
                      name: 'rows',
                      label: 'Rows',
                      type: 'repeater',
                      props: {
                        layout: [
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
                                    },
                                    {
                                      name: 'cols',
                                      label: 'Columns',
                                      type: 'string',
                                      defaultValue: 1,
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
    <div class="mt-4">
      <StringInput :field="model.subTitle2" />
    </div>
    <div class="mt-4">
      <TextInput :field="model.description2" rows="6" />
    </div>
  </div>
</template>
