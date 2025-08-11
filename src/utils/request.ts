import axios from "axios";

const service = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, // 后端 API 根路径（开发环境可配置代理）
    timeout: 5000 // 请求超时时间（5秒）
})

const servicehFullUrl = axios.create({
    timeout: 50000 // 请求超时时间（5秒）
})


export default service
export {servicehFullUrl}