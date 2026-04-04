import request from '@/utils/request'
// 测试
export const helloEmployee = () => {
  return request.get('/api/employees/hello')
}
// 新增员工
export const addEmployee = (body: any) => {
  return request.post('/api/employees', body)
}
// 分页查询
export const pageEmployee = (query: any) => {
  return request.get('/api/employees/page', { params: query })
}
// 编辑员工
export const updateEmployee = (id: any, data: any) => {
  return request.put(`/api/employees/${id}`, data)
}
// 删除员工
export const deleteEmployee = (id: any) => {
  return request.delete(`/api/employees/${id}`)
}
