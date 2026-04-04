<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import PageContainer from '@/components/PageContainer.vue'
import EmployeeEdit from '@/views/employee/components/EmployeeEdit.vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import myModule from '@/api/index'
import { ElMessage, ElMessageBox } from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
const { employee } = myModule

// 分页数据模型
const currentPage = ref(1) // 当前页码
const pageSize = ref(5) // 每页条数
const total = ref(0) // 总数据量
const initTable = async (queryStr = '') => {
  // 分页查询-请求参数
  const query = {
    query: queryStr,
    page: currentPage.value,
    size: pageSize.value,
  }
  const res = await employee.pageEmployee(query)
  employeeList.value = res.data.data[0]

  total.value = res.data.totalCount // 数据总大小
  currentPage.value = res.data.currentPage // 当前页码
  pageSize.value = res.data.currentPageSize //当前页的数据大小
}
//页数据大小改变事件
const handleSizeChange = (num) => {
  console.log('当前页大小:' + num)
  pageSize.value = num
  initTable('')
}
//页码改变事件
const handleCurrentChange = (index) => {
  console.log('当前页码:' + index)
  currentPage.value = index
  initTable('')
}

// 挂载
onMounted(async () => {
  initTable('')
})

// 表格数据模型
const employeeList = ref([])
const dialog = ref([])

// 操作列-按钮点击事件
// 删除
const onDelEmployee = async (row) => {
  try {
    await ElMessageBox.confirm(`确定删除员工: ${row.name} (工号: ${row.empNo}) 吗？`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      center: true,
    })
    const id = row.id
    const res = await employee.deleteEmployee(id)
    if (res != null) {
      ElMessage.success('删除成功')
      initTable('')
    }
  } catch (error) {
    // 用户点击了取消或关闭了对话框
    if (error === 'cancel') {
      ElMessage.info('已取消删除')
    }
  }
}
// 编辑
const onEditEmployee = (row) => {
  console.log(row)
  dialog.value.open(row, 1)
}
// 新增
const onAddEmployee = () => {
  dialog.value.open({}, 0)
}
const input = ref()
// 搜索
const onSelect = async () => {
  initTable(input.value)
}
// 重置
const onReset = () => {
  input.value = ''
  initTable('')
}
// emit事件-更新父组件数据
const refreshTable = () => {
  initTable('')
}
</script>

<template>
  <PageContainer title="员工管理">
    <template #extra>
      <div style="display: flex; gap: 10px; align-items: center">
        <div class="left">
          <el-input v-model="input" placeholder="请输入工号/姓名" clearable></el-input>
        </div>
        <el-button type="primary" @click="onSelect">搜索</el-button>
        <el-button type="warning" @click="onReset">重置</el-button>
        <el-button type="primary" @click="onAddEmployee">新增员工</el-button>
      </div>
    </template>

    <div class="table-container">
      <!-- 表格组件 -->
      <el-table
        :data="employeeList"
        style="width: 100%"
        :header-cell-style="{ textAlign: 'center' }"
        :cell-style="{ textAlign: 'center' }"
      >
        <el-table-column prop="id" label="序号" width="100"></el-table-column>
        <el-table-column prop="empNo" label="工号" width="100"></el-table-column>
        <el-table-column prop="name" label="姓名"></el-table-column>
        <el-table-column prop="age" label="年龄"></el-table-column>
        <el-table-column prop="gender" label="性别"></el-table-column>
        <el-table-column prop="department" label="部门"></el-table-column>
        <el-table-column prop="position" label="职位"></el-table-column>
        <el-table-column prop="phone" label="电话"></el-table-column>
        <el-table-column prop="email" label="邮箱"></el-table-column>
        <el-table-column prop="hireDate" label="入职日期"></el-table-column>

        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button :icon="Edit" circle type="primary" @click="onEditEmployee(row)"></el-button>
            <el-button :icon="Delete" circle type="danger" @click="onDelEmployee(row)"></el-button>
          </template>
        </el-table-column>
        <template #empty>
          <el-empty description="没有数据" height="100"></el-empty>
        </template>
      </el-table>
      <!-- 分页组件 -->
      <!-- 分页 -->
      <!-- 参数说明
     v-model:current-page: 当前页码
     v-model:page-size: 当前页大小
     :page-sizes: 可选页大小
     :total: 总数据大小
     layout: 分页可选小组件
     @size-change: 页数据大小改变事件
     @current-change: 页码改变事件 -->
      <div class="pagination-wrapper">
        <el-config-provider :locale="zhCn">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[5, 10]"
            :total="total"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </el-config-provider>
      </div>
    </div>
    <EmployeeEdit ref="dialog" @success="refreshTable"></EmployeeEdit>
  </PageContainer>
</template>
<style scoped>
.table-container {
  display: flex;
  flex-direction: column;
  min-height: 100%; /* 或设置固定高度 */
}
.pagination-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  padding: 10px 0;
}
</style>
