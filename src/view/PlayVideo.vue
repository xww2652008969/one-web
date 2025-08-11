<template>
  <div class="video-container">
    <!-- 视频播放器容器 -->
    <video
        ref="videoRef"
        controls
        width="100%"
        height="auto"
    ></video>

    <!-- 错误提示 -->
    <div v-if="errorMsg" class="error-msg">
      {{ errorMsg }}
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref, onMounted, onBeforeUnmount} from 'vue';
import Hls from 'hls.js';
import {useRoute} from "vue-router";
import request from "../utils/request.ts";

const videoRef = ref(null); // 视频 DOM 引用
const errorMsg = ref('');   // 错误信息
onMounted(() => {
  let hls = null;
  const route = useRoute();
  const Link = route.query.link;
  const stie = route.query.site
  console.log(Link)
  console.log(stie)
  request.get('/getvideoinfo', {
    params: {
      site: stie,
      link: Link,
    }
  }).then(res => {
    console.log(res.data)
    if (res.data.code === 200) {
      console.log(res.data.data)
      if (Hls.isSupported()) { // 非 Safari 浏览器使用 hls.js
        hls = new Hls({
          debug: false, // 调试模式（可选）
          enableWorker: true, // 启用 Web Worker 提升性能（推荐）
        });
        const videoEl = videoRef.value;
        // 绑定视频元素
        hls.attachMedia(videoEl);

        console.log("视频地址" + res.data.data)
        // 加载 m3u8 地址
        hls.loadSource(res.data.data);

        // 监听加载完成事件
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          videoEl.play().catch(() => {
            errorMsg.value = `QWQ手动播放一下qwq`;
          });
        });

        // 监听错误事件
        hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                errorMsg.value = '网络错误，尝试重新加载...';
                hls.startLoad(); // 自动重试加载
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                errorMsg.value = '媒体文件损坏，尝试恢复...';
                hls.recoverMediaError(); // 尝试恢复
                break;
              default:
                errorMsg.value = `播放失败：${data.details}`;
                hls.destroy(); // 销毁播放器
                break;
            }
          }
        });
      } else if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
        // Safari 原生支持 HLS，直接设置 src
        videoEl.src = m3u8Url;
        videoEl.addEventListener('loadedmetadata', () => {
          videoEl.play().catch(err => {
            errorMsg.value = `自动播放失败：${err.message}（可能需要用户手动点击播放）`;
          });
        });
        videoEl.addEventListener('error', () => {
          errorMsg.value = '视频加载失败，请检查地址是否正确';
        });
      } else {
        errorMsg.value = '当前浏览器不支持 HLS 播放';
      }
    }
  })

});

// 组件卸载时清理资源（避免内存泄漏）
onBeforeUnmount(() => {
  if (hls) {
    hls.destroy();
    hls = null;
  }
});
</script>
<style scoped>


.error-tip button {
  margin-top: 10px;
  padding: 5px 15px;
  background: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}


.video-info h2 {
  margin-top: 0;
  color: #444;
}

.video-info p {
  color: #666;
  line-height: 1.6;
  margin: 10px 0 0;
}
</style>