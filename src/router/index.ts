import {createRouter, createWebHistory} from 'vue-router';
import video from '../view/PlayVideo.vue'; // 导入播放页组件
import home from "../view/home.vue"

const routes = [

    {
        path: '/',
        name: 'Home',
        component: home,
    },
    {
        path: '/video', // 匹配路径如 /video/123（123 是视频 id）
        name: 'video',
        component: video,
    },
    // 404 页面（保持不变）
    // {
    //     path: '/:pathMatch(.*)*',
    //     name: 'NotFound',
    //     component: () => import('../view/NotFound.vue')
    // }
];
// 创建路由实例（显式类型声明）
const router = createRouter({
    history: createWebHistory(), // 或 createWebHashHistory()
    routes,
    // 可选：严格模式（开发时推荐开启，避免路由跳转异常）
    strict: true,
    // 可选：滚动行为（控制页面切换时的滚动位置）
});

// // 全局守卫：设置页面标题
// router.beforeEach((to) => {
//     document.title = to.meta.title;
// });
export default router;