<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { onUnmounted } from "vue";
import { TechnicalDataModel } from "./technical-data-model";
import RepeaterInput from "@/modules/form/components/RepeaterInput.vue";
import StringInput from "@/modules/form/components/StringInput.vue";
import ImageInput from "@/modules/upload/components/form/ImageInput.vue";
import TextInput from "@/modules/form/components/TextInput.vue";

type Props = {
  data?: any;
};

const { data = {} } = defineProps<Props>();

const [model, newModel, destroyModel] = createModel(TechnicalDataModel);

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
    <div class="mt-2">
      <RepeaterInput
        :field="model.composition"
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
    <div class="mt-2">
      <RepeaterInput
        :field="model.technicalData"
        :layout="[
          [
            {
              name: 'title',
              label: 'Title',
              type: 'string',
            },
            {
              name: 'value',
              label: 'Value',
              type: 'string',
            },
          ],
        ]"
      />
    </div>
  </div>
</template>
