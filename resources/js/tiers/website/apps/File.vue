<template>
  <div class="row">
    <div
      v-for="(pdf, i) in props.model.locals"
      :key="i"
      class="col col-12 col-sm-12 col-md-6 col-lg-4"
    >
      <div class="file" v-if="pdf && pdf.attrs.file.url">
        <a :href="pdf.attrs.file.url" target="_blank">
          <div class="img">
            <img :src="pdf.attrs.file.image.url" :alt="pdf.attrs.file.name" />
            <div class="overlay">
              <img :src="baseUrl + '/images/file-download.svg'" class="icon" />
              <span class="file-language">{{ languages[pdf.language] }}</span>
            </div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { info } from "@/lib/init";

const baseUrl = info().url?.base.absolute;

const props = defineProps({
  model: {
    type: Object,
    required: true,
  },
});

const languages = {
  en: "English",
  fr: "French",
  de: "German",
};

console.log(props.model);
</script>

<style scoped lang="scss">
@import "@scss/bootstrap";
@import "@scss/mixins/responsive";

.row {
  margin-top: 2rem;
  row-gap: 1rem;

  @include xs() {
    margin-top: 0;
  }

  @include sm() {
    margin-top: 0;
  }

  .col {
    .file {
      @include xs() {
        width: 90%;
        margin: 0 auto;
      }

      @include sm() {
        width: 60%;
        margin: 0 auto;
      }

      a {
        text-decoration: none;

        .img {
          height: 480px;
          overflow: hidden;
          border-radius: 1.5rem;
          position: relative;

          @include xs() {
            height: 400px;
          }

          @include sm() {
            height: 400px;
          }

          img {
            width: 100%;
            height: 100%;
            object-fit: fill;
            object-position: top;
          }

          .overlay {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            display: flex;
            align-items: center;
            background: $secondary;
            padding: 0.25rem 1.5rem;
            font-size: 1.25rem;
            color: $white;
            border-radius: 0.125rem;

            @include xs() {
              font-size: 1rem;
            }

            @include sm() {
              font-size: 1rem;
            }

            .icon {
              width: 20px;
              height: 20px;
              margin-right: 0.5rem;
            }
          }
        }

        .title {
          font-weight: 600;
          font-size: 1.25rem;
          text-align: center;
          margin-top: 1rem;

          @include xs() {
            font-size: 1rem;
          }

          @include sm() {
            font-size: 1rem;
          }
        }
      }
    }
  }
}
</style>
