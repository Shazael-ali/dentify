<script setup lang="ts">
import { DealerForm } from "@/forms/dealer-form";
import { api } from "@/lib/api";
import { translate } from "@/lib/metadata";
import Button from "@/modules/bootstrap/components/Button.vue";
import { successToast } from "@/modules/bootstrap/lib/toast";
import StringInput from "@/modules/form/components/StringInput.vue";
import TextInput from "@/modules/form/components/TextInput.vue";
import { createModel } from "@/modules/form/hooks/model";
import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import RecaptchaInput from "@/modules/form/components/RecaptchaInput.vue";

const buttonRef = ref<any>(null);
const isPrivacyChecked = ref(false);
const fullName = ref('');
const email = ref('');
const message = ref('');
const captcha = ref('');

const [model, newModel, destroyModel] = createModel(DealerForm);

const isFormValid = computed(() => {
  return isPrivacyChecked.value && fullName.value && email.value && message.value && captcha.value;
});

const send = () => {
  const data = model.value?.data;
  model.value?.validate()?.then((valid: boolean) => {
    if (valid) {
      buttonRef.value.start();
      api()
        .track()
        .post("/send-dealer-form", { data })
        .then(async (res: any) => {
          successToast(
            translate(
              "Thank you! Your message has been successfully submitted."
            )
          );
          destroyModel();
          isPrivacyChecked.value = false;
          fullName.value = '';
          email.value = '';
          message.value = '';
          captcha.value = '';
          buttonRef.value.stop();
          await nextTick();
          newModel();
        })
        .catch((err) => {
          buttonRef.value.stop();
        });
    }
  });
};

onMounted(() => {
  newModel();
});

onUnmounted(() => {
  destroyModel();
});
</script>

<template>
  <form @submit.prevent="send" v-if="model" class="col col-12 col-sm-12 col-md-6 dealer-form">
    <div class="row mb-3">
      <div class="form-group col-12 col-md-6 mb-3 mb-md-0">
        <StringInput :field="model.fullName" :placeholder="model.fullName.hint"
          @input="(value: string) => fullName = value" />
      </div>
      <div class="form-group col-12 col-md-6">
        <StringInput :field="model.email" :placeholder="model.email.hint" @input="(value: string) => email = value" />
      </div>
    </div>
    <div class="form-group mb-4">
      <TextInput :field="model.message" :placeholder="model.message.hint" rows="6"
        @input="(value: string) => message = value" />
    </div>
    <div class="form-group mb-4">
      <div class="form-check">
        <input type="checkbox" class="form-check-input" id="privacyPolicy" v-model="isPrivacyChecked" />
        <label class="form-check-label fw-normal" for="privacyPolicy">
          Data protection is of a particularly high priority for managing
          Dentify GmbH. I have read the
          <a href="/privacy" target="_blank">privacy policy</a> of Dentify and
          agree with it.
        </label>
      </div>
    </div>
    <div class="form-group mb-4">
      <RecaptchaInput :field="model.captcha" @input="(value: string) => captcha = value" />
    </div>
    <Button type="submit" class="btn btn-secondary submit-btn" :spinner-small="true" ref="buttonRef"
      :disabled="!isFormValid">
      {{ translate("Send Message") }}
    </Button>
  </form>
</template>

<style lang="scss">
@import "@scss/bootstrap";
@import "@scss/mixins/responsive";

.dealer-form {
  margin-top: 1.6rem;

  textarea {
    resize: none;
  }

  .form-group {
    .form-label {
      color: $primary;
      font-weight: 500;
      font-size: 0.8rem;
      margin-bottom: 0.25rem;
    }

    .form-check-label {
      @include xs() {
        font-size: 0.85rem;
      }

      @include sm() {
        font-size: 0.85rem;
      }

      @include md() {
        font-size: 0.85rem;
      }
    }

    input:not([type="checkbox"]),
    textarea {
      border-radius: 0.5rem;
      font-size: 0.875rem;
      padding: 0.5rem 1rem;

      &::placeholder {
        font-size: 0.75rem;
        color: #bfbfbf;
      }
    }
  }

  .btn {
    color: $white;
    width: 100%;
    border-radius: 4rem;
    padding: 0.65rem 0;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .text-muted {
    display: none;
  }
}
</style>
