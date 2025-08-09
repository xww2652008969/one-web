<script setup lang="ts">
import {ref} from 'vue'
import VideoList from "./components/VideoList.vue";

// 定义响应式数据
const headerHeight = ref('60px')
const footerHeight = ref('40px')
const headerTitle = ref('顶部导航栏')
const footerContent = ref('底部信息')
</script>

<template>
  <div class="layout-container">
    <!-- 上方区域 -->
    <header class="layout-header" :style="{ height: headerHeight }">
      <div class="header-content">
        <h1>{{ headerTitle }}</h1>
      </div>
    </header>

    <!-- 中间区域 -->
    <div class="layout-main">
      <video-list></video-list>
      <!-- 左侧区域 -->
      <!--                  <aside class="layout-sidebar" :style="{ width: leftWidth }">-->
      <!--                    <video-list></video-list>-->
      <!--                  </aside>-->

      <!--       右侧区域 -->
      <!--            <main class="layout-content">-->
      <!--              <div class="content-wrapper">-->
      <!--                <h2>主要内容区域</h2>-->
      <!--                <p>{{ mainContent }}</p>-->
      <!--              </div>-->
      <!--            </main>-->
      <!--          </div>-->
    </div>


    <!-- 下方区域 -->
    <footer class="layout-footer" :style="{ height: footerHeight }">
      <div class="footer-content">
        <p>{{ footerContent }}</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.layout-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.layout-header {
  background-color: #409eff;
  color: white;
  display: flex;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-content h1 {
  margin: 0;
  font-size: 1.5em;
}

.layout-main {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.layout-sidebar {
  background-color: #f5f7fa;
  border-right: 1px solid #e4e7ed;
  overflow-y: auto;
}

.sidebar-content {
  padding: 20px;
}

.layout-content {
  flex: 1;
  overflow-y: auto;
  background-color: #ffffff;
}

.content-wrapper {
  padding: 20px;
}

.layout-footer {
  background-color: #f5f7fa;
  border-top: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-content p {
  margin: 0;
  color: #909399;
  font-size: 0.9em;
}
</style>