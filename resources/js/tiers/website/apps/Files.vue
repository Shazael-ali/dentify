<template>
  <div class="downloads-component">
    <div class="tabs">
      <div class="tab-titles">
        <div
          class="tab-title"
          v-for="(category, index) in categories"
          :key="index"
          :data-tab="category.id"
          :class="{ active: activeTab === category.id }"
          @click="setActiveTab(category.id)"
        >
          {{ category.local.title }}
        </div>
      </div>
      <div class="tab-contents">
        <div
          class="tab-content"
          v-for="(category, index) in categories"
          :key="index"
          :data-tab="category.id"
          :class="{ active: activeTab === category.id }"
        >
          <div class="files-wrapper">
            <div v-if="files[category.id]">
              <div v-if="category.attrs.fileType === 'catalogues'">
                <div class="row">
                  <div
                    v-for="(pdf, i) in files[category.id][0].locals"
                    :key="i"
                    class="col col-12 col-sm-12 col-md-6 col-lg-4"
                  >
                    <div class="file" v-if="pdf.attrs.file">
                      <a :href="pdf.attrs.file.url" target="_blank">
                        <div class="img">
                          <img
                            :src="pdf.attrs.file.image.url"
                            :alt="pdf.attrs.file.name"
                          />
                          <div class="overlay">
                            <img
                              :src="baseUrl + '/images/file-download.svg'"
                              class="icon"
                            />
                            <span class="file-language">{{
                              languages[pdf.language]
                            }}</span>
                          </div>
                        </div>
                        <h2 class="title">
                          {{ files[category.id][0].local.title }}
                        </h2>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else-if="category.attrs.fileType === 'products'">
                <form @submit.prevent>
                  <div class="input-group mb-2">
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Search files..."
                      aria-label="Search files"
                      @input="debouncedSearchFiles(category.id)"
                      v-model="searchText"
                    />
                  </div>
                </form>
                <div class="row">
                  <div
                    v-for="(pdf, i) in files[category.id]"
                    :key="i"
                    class="col col-4 col-sm-4 col-md-3 col-lg-2"
                  >
                    <div
                      class="file"
                      style="width: fit-content; margin: 0 auto"
                    >
                      <a :href="`${pdf.url}#filesSection`">
                        <div class="thumbnail">
                          <img
                            :src="pdf.local.attrs.file.thumbnail.url"
                            :alt="pdf.local.attrs.name"
                          />
                          <h2 class="title">{{ pdf.local.attrs.file.name }}</h2>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="spinner-container" v-else>
              <Spinner />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { api } from "@/lib/api";
import Spinner from "@/modules/bootstrap/components/Spinner.vue";
import { info } from "@/lib/init";

const props = defineProps({
  categories: {
    type: Array<any>,
    required: true,
  },
});

const languages = {
  en: "English",
  fr: "French",
  de: "German",
};

const baseUrl = info().url?.base.absolute;

const files = ref({});
const originalFiles = ref({});
const activeTab = ref(
  props.categories.length > 0 ? props.categories[0].id : null
);
const searchText = ref("");

const searchFiles = (categoryId: number) => {
  if (!searchText.value) {
    files.value[categoryId] = originalFiles.value[categoryId];
    return;
  }

  const categoryFiles: any[] = files.value[categoryId];
  const filtered = categoryFiles.filter((pdf: any) =>
    pdf.local.attrs.file.name
      .toLowerCase()
      .includes(searchText.value.toLowerCase())
  );

  files.value[categoryId] = filtered;
};

const debounce = (func: Function, delay: number) => {
  let timeoutId: number;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

const debouncedSearchFiles = debounce(searchFiles, 250);

const setActiveTab = async (tabId: number) => {
  activeTab.value = tabId;
  if (!files.value[tabId]) {
    await getFilesByCategory(tabId);
    originalFiles.value[tabId] = [...files.value[tabId]];
  }
};

const duplicateArray = (array: any[], times: number): any[] => {
  let duplicatedArray = [];
  for (let i = 0; i < times; i++) {
    duplicatedArray = duplicatedArray.concat(...array);
  }
  return duplicatedArray;
};

const getFilesByCategory = async (categoryId: number) => {
  try {
    const params = { params: { categoryId } };
    const res: any = await api().track().get("/get-files", params);
    files.value[categoryId] = duplicateArray(res.data, 100);
  } catch (error) {
    console.error("Error fetching files: ", error);
  }
};

onMounted(async () => {
  await getFilesByCategory(props.categories[0].id);
  await setActiveTab(props.categories[0].id);
});
</script>

<style scoped lang="scss">
@import "@scss/bootstrap";
@import "@scss/mixins/responsive";

.downloads-component {
  .tabs {
    display: flex;
    flex-direction: column;
    margin-top: 2.5rem;

    @include xs() {
      margin-top: 1rem;
    }

    @include sm() {
      margin-top: 1rem;
    }

    .tab-titles {
      display: flex;
      justify-content: space-between;

      @include xs() {
        flex-direction: column;
        gap: 0.5rem;
        width: 90%;
        margin: 0 auto;
      }

      @include sm() {
        flex-direction: column;
        gap: 0.5rem;
        width: 90%;
        margin: 0 auto;
      }

      .tab-title {
        user-select: none;
        color: $primary;
        font-size: 1.25rem;
        position: relative;
        cursor: pointer;

        @include xs() {
          font-size: 1rem;
        }

        @include sm() {
          font-size: 1rem;
        }

        @include md() {
          font-size: 1.125rem;
        }

        &.active {
          font-weight: 600;

          &::after {
            content: "";
            position: absolute;
            bottom: 0;
            left: 0;
            width: 50%;
            border-bottom: 2px solid $primary;
            transform: translate(50%);

            @include xs() {
              display: none;
            }

            @include sm() {
              display: none;
            }
          }
        }
      }
    }

    .tab-contents {
      display: block;
      height: 100%;

      .tab-content {
        display: none;

        &.active {
          display: block;
        }
      }

      .files-wrapper {
        height: 100%;
        min-height: 50vh;

        form {
          margin-top: 1.5rem;

          .input-group {
            width: 50%;
            margin: 0 auto;

            @include xs() {
              width: 75%;
            }

            @include sm() {
              width: 75%;
            }
          }
        }
      }

      .spinner-container {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 50vh;
      }
    }
  }

  .row {
    margin-top: 2rem;
    row-gap: 1rem;

    @include xs() {
      margin-top: 1rem;
    }

    @include sm() {
      margin-top: 1rem;
    }

    @include md() {
      margin-top: 1rem;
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

            @include md() {
              height: 425px;
            }

            @include lg() {
              height: 425px;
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

          .thumbnail {
            height: 100%;
            width: 100px;
            border-radius: 0.5rem;
            position: relative;
            display: flex;
            flex-direction: column;

            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              border-radius: 0.25rem;
            }

            .title {
              font-size: 0.825rem;
              margin-top: 0.5rem;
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

            @include md() {
              font-size: 1rem;
            }
          }
        }
      }
    }
  }
}
</style>
