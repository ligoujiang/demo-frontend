<script setup lang="ts">
import { ref } from 'vue'
import myModule from '@/api/index'
import { ElMessage, ElMessageBox } from 'element-plus'
const { employee } = myModule

// 默认关闭弹窗
const dialogVisible = ref(false)
// 区分新增/编辑操作
const flag = ref()
// 处理表单数据
const open = async (row, f) => {
  dialogVisible.value = true
  formModel.value = row
  flag.value = f
}
// 表单数据
const formModel = ref({})
// 字段规则
const rules = {
  empNo: [{ required: true, message: '请输入工号' }],
  name: [{ required: true, message: '请输入姓名' }],
}

// 表单取消按钮
const handleCancel = () => {
  dialogVisible.value = false
}

const emit = defineEmits(['success'])

// 表单确认按钮
const handleSubmit = async () => {
  dialogVisible.value = false
  if (flag.value === 0) {
    console.log('新增员工')
    const res = await employee.addEmployee(formModel.value)
    if (res != null) {
      ElMessage.success('添加成功')
      emit('success')
    }
  } else {
    console.log('编辑员工')
    const id = formModel.value.id
    const res = await employee.updateEmployee(id, formModel.value)
    if (res != null) {
      ElMessage.success('更新成功')
      emit('success')
    }
  }
}

//向外暴露方法-用于父传子
defineExpose({
  open,
})
</script>

<template>
  <el-dialog v-model="dialogVisible" :title="formModel.id ? '编辑员工' : '新增员工'" width="30%">
    <el-form :model="formModel" :rules="rules">
      <el-form-item prop="empNo" label="工号">
        <el-input v-model="formModel.empNo" placeholder="请输入工号"></el-input>
      </el-form-item>
      <el-form-item prop="name" label="姓名">
        <el-input v-model="formModel.name" placeholder="请输入姓名"></el-input>
      </el-form-item>
      <el-form-item prop="age" label="年龄">
        <el-input v-model="formModel.age" placeholder="请输入年龄"></el-input>
      </el-form-item>
      <el-form-item prop="gender" label="性别">
        <el-input v-model="formModel.gender" placeholder="请输入性别"></el-input>
      </el-form-item>
      <el-form-item prop="department" label="部门">
        <el-input v-model="formModel.department" placeholder="请输入部门"></el-input>
      </el-form-item>
      <el-form-item prop="position" label="职位">
        <el-input v-model="formModel.position" placeholder="请输入职位"></el-input>
      </el-form-item>
      <el-form-item prop="phone" label="电话">
        <el-input v-model="formModel.phone" placeholder="请输入电话"></el-input>
      </el-form-item>
      <el-form-item prop="email" label="邮箱">
        <el-input v-model="formModel.email" placeholder="请输入邮箱"></el-input>
      </el-form-item>
      <el-form-item label="入职日期" prop="hireDate">
        <el-date-picker
          v-model="formModel.hireDate"
          type="datetime"
          placeholder="请选择入职日期"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          :disabled-date="disabledDate"
          :shortcuts="shortcuts"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确认</el-button>
      </span>
    </template>
  </el-dialog>
</template>
