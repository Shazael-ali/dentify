<script setup lang="ts">
import { ContactForm } from "@/forms/contact-form";
import { api } from "@/lib/api";
import { translate } from "@/lib/metadata";
import Button from "@/modules/bootstrap/components/Button.vue";
import { successToast } from "@/modules/bootstrap/lib/toast";
import PhoneInput from "@/modules/form/components/PhoneInput.vue";
import RecaptchaInput from "@/modules/form/components/RecaptchaInput.vue";
import StringInput from "@/modules/form/components/StringInput.vue";
import TextInput from "@/modules/form/components/TextInput.vue";
import { createModel } from "@/modules/form/hooks/model";
import { nextTick, onMounted, onUnmounted, ref } from "vue";

const buttonRef = ref<any>(null);
const [model, newModel, destroyModel] = createModel(ContactForm);

const send = () => {
  const data = model.value?.data;
  model.value?.validate()?.then((valid: boolean) => {
    if (valid) {
      buttonRef.value.start();
      api()
        .track()
        .post("/send-form", { data })
        .then(async (res: any) => {
          successToast(
            translate(
              "Thank you! Your message has been successfully submitted."
            )
          );
          destroyModel();
          await nextTick();
          newModel();
          buttonRef.value.stop();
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
  <form @submit.prevent="send" v-if="model">
    <div class="row mb-sm-3">
      <div class="form-group col-12 col-sm-6 col-md-6">
        <StringInput :field="model.fullName" :placeholder="model.fullName.hint" />
      </div>
      <div class="form-group col-12 col-sm-6 col-md-6">
        <StringInput :field="model.email" :placeholder="model.email.hint" />
      </div>
    </div>
    <div class="row mb-sm-3">
      <div class="form-group col-12 col-sm-6 col-md-6">
        <PhoneInput :field="model.phone" default-country="DE" default-calling-code="49" class="phone-input" />
      </div>
      <div class="form-group col-12 col-sm-6 col-md-6">
        <StringInput :field="model.subject" :placeholder="model.subject.hint" />
      </div>
    </div>
    <div class="form-group mb-4">
      <TextInput :field="model.message" :placeholder="model.message.hint" rows="6" />
    </div>
    <div class="form-group mb-4">
      <RecaptchaInput :field="model.captcha" />
    </div>
    <Button type="submit" class="btn btn-secondary submit-btn" :spinner-small="true" ref="buttonRef">
      {{ translate("Send Message") }}
    </Button>
  </form>
</template>

<style lang="scss">
@import "@scss/bootstrap";
@import "@scss/mixins/responsive";

.form {
  margin-top: 1.6rem;

  @include xs() {
    margin-top: 0;
  }

  @include sm() {
    margin-top: 0;
  }

  @include md() {
    margin-top: 0;
  }

  textarea {
    resize: none;
  }

  .form-group {
    @include xs() {
      margin-bottom: 0.25rem;
    }

    .form-label {
      color: $primary;
      font-weight: 600;
      font-size: 0.8rem;
      margin-bottom: 0.25rem;
    }

    input,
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

  .submit-btn {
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

  .phone-input {
    border-top-left-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
  }
}
</style>
