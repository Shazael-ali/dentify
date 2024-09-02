<template>
  <div class="row gy-4">
    <div
      v-for="(pdf, i) in pdfs"
      :key="i"
      class="col col-12 col-sm-12 col-md-6"
    >
      <div class="file">
        <a :href="pdf.url">
          <div class="img">
            <canvas :ref="(el: any) => (canvasRefs[i] = el)"></canvas>
          </div>
          <h2 class="title">{{ pdf.attrs.en_file.name }}</h2>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { info } from "@/lib/init";
import { onMounted, ref } from "vue";
import * as pdfjsLib from "pdfjs-dist";

const baseUrl = info().url?.base.absolute;

const props = defineProps({
  pdfs: {
    type: Array<any>,
    required: true,
  },
});

const canvasRefs = ref<any[]>([]);

onMounted(() => {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.5.136/pdf.worker.min.mjs";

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
  for (let i = 0; i < props.pdfs.length; i++) {
    await renderPDF(props.pdfs[i].attrs.en_file.url, i);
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
          height: 525px;
          overflow: hidden;
          border-radius: 1.5rem;

          @include xs() {
            height: 400px;
          }

          @include sm() {
            height: 400px;
          }

          @include md() {
            height: 450px;
          }

          canvas {
            width: 100%;
            height: 100%;
            object-fit: fill;
            object-position: top;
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
