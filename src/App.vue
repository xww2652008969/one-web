<script setup lang="ts">
import {ref} from 'vue'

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

    <router-view></router-view>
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