<script lang="ts" setup>
import { Field } from "../lib/field";
import FieldWrapper, { GroupSlots } from "./base/FieldWrapper.vue";

defineOptions({
  inheritAttrs: false,
});

defineSlots<GroupSlots>();

type Props = {
  field: Field;
  noLabel?: boolean;
  placeholder?: string;
  limit?: number;
};
const props = defineProps<Props>();

const {
  field,
  noLabel = false,
  placeholder = props.field.label,
  limit = undefined,
} = props;

const update = (e) => {
  field.update(e.target.value);
};

const touch = (e) => {
  field.touch(e);
};

const blur = (e) => {
  field.blur(e);
};
</script>
<template>
  <FieldWrapper :field="field" :no-label="noLabel">
    <template v-for="(_, slot) in $slots" v-slot:[slot]="scope">
      <slot :name="slot" v-bind="{ ...scope }" />
    </template>
    <template #="{ id }">
      <template v-if="limit">
        <div class="mt-2">{{ limit - field.value.length }} / {{ limit }}</div>
      </template>
      <div class="form-group" style="width: 100%">
        <textarea
          :id="id"
          class="form-control"
          :class="{ 'is-invalid': field.hasErrors }"
          v-bind="$attrs"
          @input="update"
          @focus="touch"
          @blur="blur"
          autocomplete="off"
          spellcheck="false"
          style="resize: none"
          :placeholder="placeholder"
          :maxlength="limit"
          >{{ field.value }}</textarea
        >
      </div>
    </template>
  </FieldWrapper>
</template>
