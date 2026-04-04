import axios from 'axios'
import { ElMessage } from 'element-plus'

const baseURL = 'http://localhost:8080'

const instance = axios.create({
  baseURL: baseURL, //基地址
  timeout: 100000, //超时时间
})

//请求拦截器
instance.interceptors.request.use(
  // 请求成功时的处理
  (config) => {
    return config // 必须返回配置对象
  },
  // 请求发送前发生错误时的处理
  (error) => Promise.reject(error), // 必须返回被拒绝的Promise
)
//响应拦截器
instance.interceptors.response.use(
  (res) => {
    // 判断业务逻辑是否成功
    if (res.data.code === 200) {
      //ElMessage.info('请求数据成功')
      return res.data
    } else {
      ElMessage.error(res.data.message)
    }
  },
  // 响应获取前发生错误时的处理
  (error) => {
    console.log('响应错误码:' + error.response.status)
    return Promise.reject(error)
  },
)
export default instance
export { baseURL }
