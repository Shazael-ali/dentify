<script setup lang="ts">
import { ref, defineProps } from "vue";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const selectAllChecked = ref(false);
const fileCheckboxes = ref(props.product.attrs.files?.map(() => false));

console.log(fileCheckboxes.value);
const selectAll = () => {
  selectAllChecked.value = !selectAllChecked.value;
  fileCheckboxes.value.map(() => selectAllChecked.value);
};

const downloadFiles = () => {
  const checkedIndices = fileCheckboxes.value
    .map((checked, index) => (checked ? index : -1))
    .filter((index) => index !== -1);

  checkedIndices.forEach((index) => {
    const { name, url } = props.product.attrs.files[index].file;
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });
};
</script>

<template>
  <div class="col col-12 col-sm-12 col-md-6 col-lg-4">
    <div class="product-container">
      <div class="product">
        <a :href="product.url">
          <div class="img">
            <img :src="product.attrs.image.url" :alt="product.local.title" />
          </div>
          <h2 class="title">{{ product.local.title }}</h2>
        </a>
        <button class="download" id="product-download">
          <span>download product</span>
          <svg
            class="icon"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.90129 12.9792H5.09796C2.23379 12.9792 1.00879 11.7542 1.00879 8.88999V8.81416C1.00879 6.22416 2.02962 4.97583 4.31629 4.75999C4.54962 4.74249 4.77129 4.91749 4.79462 5.15666C4.81796 5.39583 4.64296 5.61166 4.39796 5.63499C2.56629 5.80416 1.88379 6.66749 1.88379 8.81999V8.89583C1.88379 11.27 2.72379 12.11 5.09796 12.11H8.90129C11.2755 12.11 12.1155 11.27 12.1155 8.89583V8.81999C12.1155 6.65583 11.4213 5.79249 9.55462 5.63499C9.31546 5.61166 9.13462 5.40166 9.15796 5.16249C9.18129 4.92333 9.38546 4.74249 9.63046 4.76583C11.9521 4.96416 12.9905 6.21833 12.9905 8.82583V8.90166C12.9905 11.7542 11.7655 12.9792 8.90129 12.9792Z"
              fill="#2A2760"
            />
            <path
              d="M7 9.11783C6.76083 9.11783 6.5625 8.91949 6.5625 8.68033V1.16699C6.5625 0.927826 6.76083 0.729492 7 0.729492C7.23917 0.729492 7.4375 0.927826 7.4375 1.16699V8.68033C7.4375 8.92533 7.23917 9.11783 7 9.11783Z"
              fill="#2A2760"
            />
            <path
              d="M6.99958 9.77107C6.88875 9.77107 6.77792 9.73024 6.69042 9.64274L4.73625 7.68857C4.56708 7.5194 4.56708 7.2394 4.73625 7.07023C4.90542 6.90107 5.18542 6.90107 5.35458 7.07023L6.99958 8.71523L8.64458 7.07023C8.81375 6.90107 9.09375 6.90107 9.26292 7.07023C9.43208 7.2394 9.43208 7.5194 9.26292 7.68857L7.30875 9.64274C7.22125 9.73024 7.11042 9.77107 6.99958 9.77107Z"
              fill="#2A2760"
            />
          </svg>
        </button>
        <div class="files" v-if="product.attrs.files">
          <div
            v-for="(file, index) in product.attrs.files"
            :key="index"
            class="form-check"
          >
            <input
              class="form-check-input file-checkbox"
              type="checkbox"
              :id="`${product.local.title}${index}`"
              :data-url="file.file.url"
              v-model="fileCheckboxes[index]"
            />
            <label
              class="form-check-label"
              :for="`${product.local.title}${index}`"
              >{{ file.file.name }}</label
            >
          </div>
          <div class="footer">
            <div class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                :id="`selectAll${product.id}`"
                @change="selectAll"
                v-model="selectAllChecked"
              />
              <label class="form-check-label" :for="`selectAll${product.id}`">
                select all
              </label>
            </div>
            <a id="download" class="download-btn" @click="downloadFiles">
              <svg
                class="icon"
                width="20"
                height="20"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.90129 12.9792H5.09796C2.23379 12.9792 1.00879 11.7542 1.00879 8.88999V8.81416C1.00879 6.22416 2.02962 4.97583 4.31629 4.75999C4.54962 4.74249 4.77129 4.91749 4.79462 5.15666C4.81796 5.39583 4.64296 5.61166 4.39796 5.63499C2.56629 5.80416 1.88379 6.66749 1.88379 8.81999V8.89583C1.88379 11.27 2.72379 12.11 5.09796 12.11H8.90129C11.2755 12.11 12.1155 11.27 12.1155 8.89583V8.81999C12.1155 6.65583 11.4213 5.79249 9.55462 5.63499C9.31546 5.61166 9.13462 5.40166 9.15796 5.16249C9.18129 4.92333 9.38546 4.74249 9.63046 4.76583C11.9521 4.96416 12.9905 6.21833 12.9905 8.82583V8.90166C12.9905 11.7542 11.7655 12.9792 8.90129 12.9792Z"
                  fill="#2A2760"
                />
                <path
                  d="M7 9.11783C6.76083 9.11783 6.5625 8.91949 6.5625 8.68033V1.16699C6.5625 0.927826 6.76083 0.729492 7 0.729492C7.23917 0.729492 7.4375 0.927826 7.4375 1.16699V8.68033C7.4375 8.92533 7.23917 9.11783 7 9.11783Z"
                  fill="#2A2760"
                />
                <path
                  d="M6.99958 9.77107C6.88875 9.77107 6.77792 9.73024 6.69042 9.64274L4.73625 7.68857C4.56708 7.5194 4.56708 7.2394 4.73625 7.07023C4.90542 6.90107 5.18542 6.90107 5.35458 7.07023L6.99958 8.71523L8.64458 7.07023C8.81375 6.90107 9.09375 6.90107 9.26292 7.07023C9.43208 7.2394 9.43208 7.5194 9.26292 7.68857L7.30875 9.64274C7.22125 9.73024 7.11042 9.77107 6.99958 9.77107Z"
                  fill="#2A2760"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@import "@scss/config/colors";

.product-container {
  .product {
    text-align: center;
    color: $primary;

    a {
      text-decoration: none;
    }

    .img {
      height: 400px;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 0.625rem;
      background: #fff;
      border-radius: 1.5rem;
      padding: 1.25rem;

      img {
        object-fit: contain;
        height: 80%;
        width: 100%;
      }
    }

    .title {
      margin-top: 1.5rem;
      font-size: 1.2rem;
    }

    .download {
      font-size: 0.8rem;
      margin-top: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      outline: none;
      color: $primary;
      width: 100%;
      background: none;

      .icon {
        margin-left: 0.25rem;
      }
    }

    .files {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: start;
      width: 65%;
      margin: 0.5rem auto 0;
      padding: 0.5rem;
      border-radius: 0.5rem;
      background: #fff;
      transition: height 0.5s ease-in-out;
      overflow: hidden;

      .form-check {
        .form-check-label {
          line-height: 1.1;
          text-align: left;
          user-select: none;
        }
      }

      .footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        margin-top: 0.5rem;
        padding-top: 0.4rem;
        border-top: 1px solid #ececec;

        .download-btn {
          width: fit-content;

          svg {
            vertical-align: text-bottom;
            cursor: pointer;
          }
        }
      }
    }
  }
}
</style>
