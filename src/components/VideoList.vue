<script setup lang="ts">

// 视频信息
import {onMounted, reactive, ref} from "vue";
import {NCollapse, NCollapseItem, NPagination} from "naive-ui";
import request, {servicehFullUrl} from "../utils/request.ts";
import router from "../router";

// 网站信息
interface VideoSite {
  sites: string
  sitesClassify: string[]
}

interface VideoList {
  link: string
  title: string
  imgurl: string
  imgtype: string
}

const leftWidth = ref('200px')
const page = ref(1)
const currentsite = ref("")
const currentclassify = ref("")
onMounted(() => {
  getSutes()
});

let videoSites = reactive<VideoSite[]>([])
let videoList = reactive<VideoList[]>([])


function getSutes() {
  const api = request.get('/getsites');
  api.then(function (response) {
    console.log("点击")
    if (response.status != 200) {
      console.error("获取视频网站列表失败:", response.status);
      return
    }
    const data = response.data.data;
    console.log(data)
    videoSites.length = 0;
    if (Array.isArray(data)) {
      data.forEach((site) => {
        videoSites.push({
          sites: site.sites,
          sitesClassify: site.sitesClassify
        });
      });
    }
  }).catch(function (error) {
    console.error("获取视频网站列表失败:", error);
  });
}


function setimg(site: string, classify: string, page: number) {
  var getvideolist = request.get("/getvideolist", {params: {site: site, classify: classify, page: page}});
  getvideolist.then(function (response) {
    if (response.status != 200) {
      console.log("请求错误")
      return
    }
    videoList.length = 0;
    const data = response.data.data;
    if (Array.isArray(data)) {
      data.forEach((item) => {

        if (item.imgtype == "base64") {
          servicehFullUrl.get(item.imgurl).then(function (response) {
            videoList.push({
              link: item.link,
              title: item.title,
              imgurl: response.data,
              imgtype: "base64"
            });
          })
          return
        }
        videoList.push({
          link: item.link,
          title: item.title,
          imgurl: item.imgurl,
          imgtype: item.imgtepy
        });
      });
    }
  })
}

function uping(site: string, classify: string) {
  page.value = 1
  currentsite.value = site
  currentclassify.value = classify
  setimg(site, classify, page.value)
}

function uppage(page: number) {
  console.log(page)
  setimg(currentsite.value, currentclassify.value, page)
}

const goToPlayPage = (link: string, site: string) => {
  router.push({path: '/video', query: {link: link, site: site}})
}

</script>
<template>

  <aside class="layout-sidebar" :style="{ width: leftWidth }">
    <n-collapse>
      <n-collapse-item
          v-for="site in videoSites"
          :key="site.sites"
          :title=site.sites
      >
        <n-collapse v-for="category in site.sitesClassify" :key="category">
          <button @click=uping(site.sites,category)>{{ category }}</button>
        </n-collapse>
      </n-collapse-item>
    </n-collapse>
  </aside>
  <main class="layout-content">
    <div class="videolist-div">
      <div class="video-grid">
        <div class="video-item" @click="goToPlayPage(item.link,currentsite)" v-for="item in videoList"
             :key="item.title">
          <div class="image-container">
            <img :src="item.imgurl" :alt="item.title" class="video-image"/>
          </div>
          <div class="video-title">{{ item.title }}</div>
        </div>
      </div>
      <!-- 添加分页组件 -->
      <div class="pagination-container">
        <n-pagination :on-update-page="uppage" :page-size="10" :total="100" :default-page="1" :default-page-size="10"
                      v-model:page="page" :page-count="100"/>
      </div>
    </div>
  </main>


</template>

<style scoped>
.layout-sidebar {
  background-color: #f5f7fa;
  border-right: 1px solid #e4e7ed;
  overflow-y: auto;
  flex-shrink: 0;
}

.layout-content {
  flex: 1;
  overflow-y: auto;
  background-color: #ffffff;
}

.videolist-div {
  padding: 20px;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.video-item {
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  background-color: #fff;
}

.video-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.image-container {
  width: 100%;
  height: 150px;
  overflow: hidden;
  position: relative;
  background-color: #f5f5f5;
}

.video-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.3s ease;
}

.video-item:hover .video-image {
  transform: scale(1.05);
}

.video-title {
  padding: 12px;
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 分页容器样式 */
.pagination-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  padding: 20px 0;
}

</style>