<template>
  <div class="row gy-4">
    <div
      v-for="(pdf, i) in pdfs"
      :key="i"
      class="col col-12 col-sm-12 col-md-6 col-lg-4"
    >
      <div class="file" v-if="pdf.pdf">
        <a :href="pdf.pdf.url" target="_blank">
          <div class="img">
            <canvas :ref="(el: any) => (canvasRefs[i] = el)"></canvas>
            <div class="overlay">
              <img :src="baseUrl + '/images/file-download.svg'" class="icon" />
              <span class="file-language">{{ pdf.language }}</span>
            </div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { info } from "@/lib/init";
import * as pdfjsLib from "pdfjs-dist";
import { onMounted, ref } from "vue";

const baseUrl = info().url?.base.absolute;

const props = defineProps({
  model: {
    type: Object,
    required: true,
  },
});

const canvasRefs = ref<any[]>([]);
const pdfs = ref([
  {
    language: "English",
    pdf: props.model.attrs.en_file,
  },
  {
    language: "German",
    pdf: props.model.attrs.de_file,
  },
  {
    language: "French",
    pdf: props.model.attrs.fr_file,
  },
]);

onMounted(() => {
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    "/node_modules/pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).href;

  renderPDFs();
});

const renderPDF = async (url: string, index: number) => {
  try {
    const loadingTask = pdfjsLib.getDocument(url);
    const pdf = await loadingTask.promise;
    const page = await pdf.getPage(1);

    const scale = 1.5;
    const viewport = page.getViewport({ scale });

    const canvas = canvasRefs.value[index];
    const context = canvas.getContext("2d");
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    const renderContext = {
      canvasContext: context,
      viewport: viewport,
    };

    await page.render(renderContext).promise;
  } catch (error) {
    console.error("Error rendering PDF:", error);
  }
};

const renderPDFs = async () => {
  for (let i = 0; i < pdfs.value.length; ++i) {
    await renderPDF(pdfs.value[i].pdf.url, i);
  }
};
</script>

<style scoped lang="scss">
@import "@scss/bootstrap";
@import "@scss/mixins/responsive";

.row {
  margin-top: 1rem;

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

          canvas {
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
