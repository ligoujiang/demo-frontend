<script setup>
import { ref } from 'vue'
import { Management, Promotion, User, SwitchButton, CaretBottom } from '@element-plus/icons-vue'
import router from '@/router'
import 'element-plus/dist/index.css' // 引入样式文件
import { ElMessageBox } from 'element-plus'

// 随机头像
const avatar = ref('https://api.dicebear.com/9.x/avataaars/svg?seed=' + Math.random().toString(36).slice(-6))
</script>

<template>
  <el-container class="layout-container">
    <!-- 左侧菜单 -->
    <el-aside width="200px">
      <el-menu router :default-active="$route.path">
        <el-menu-item index="/employee/manage">
          <el-icon>
            <Management />
          </el-icon>
          <span>员工管理</span>
        </el-menu-item>
        <el-menu-item index="/system">
          <el-icon>
            <Promotion />
          </el-icon>
          <span>设置</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <!-- 右侧主区域 -->
    <el-container>
      <!-- 头部区域 -->
      <el-header>
        <div class="header-title">
          <span class="title-icon">📋</span>
          <h1>员工信息管理系统</h1>
        </div>
        <!-- 下拉菜单 -->
        <el-dropdown placement="bottom-end" @command="handleCommand">
          <span class="el-dropdown__box">
            <el-avatar :src="avatar" />
            <el-icon>
              <CaretBottom />
            </el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile" :icon="User">基本资料</el-dropdown-item>
              <el-dropdown-item command="logout" :icon="SwitchButton">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <el-main>
        <router-view></router-view>
      </el-main>
      <!-- 底部区域 -->
      <!-- <el-footer>底部区域</el-footer> -->
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;
  background-color: #f5f7fa;

  // 左侧菜单
  .el-aside {
    background: linear-gradient(180deg, #304156 0%, #1f2d3d 100%);
    box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
    overflow-y: auto;

    .el-menu {
      border-right: none;
      background-color: transparent;

      .el-menu-item {
        color: rgba(255, 255, 255, 0.65);
        transition: all 0.3s ease;

        &:hover,
        &.is-active {
          background-color: #409eff !important;
          color: #fff !important;
        }

        .el-icon {
          margin-right: 8px;
        }
      }
    }
  }

  // 顶部导航栏
  .el-header {
    background-color: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    height: 60px;

    .header-title {
      display: flex;
      align-items: center;
      gap: 12px;

      .title-icon {
        font-size: 28px;
        filter: drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.1));
      }

      h1 {
        font-size: 22px;
        font-weight: 700;
        color: #303133;
        margin: 0;
        letter-spacing: 2px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-shadow: 2px 2px 4px rgba(102, 126, 234, 0.2);
      }
    }

    .el-dropdown__box {
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 8px 12px;
      border-radius: 8px;
      transition: background-color 0.3s ease;

      &:hover {
        background-color: #f5f7fa;
      }

      &:active,
      &:focus {
        outline: none;
      }

      .el-avatar {
        width: 36px;
        height: 36px;
        border: 2px solid #409eff;
      }

      .el-icon {
        color: #909399;
        margin-left: 8px;
        font-size: 14px;
        transition: transform 0.3s ease;
      }

      &:hover .el-icon {
        transform: rotate(180deg);
      }
    }
  }

  // 主内容区
  .el-main {
    padding: 20px;
    background-color: #f5f7fa;
  }

  // 底部区域
  .el-footer {
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: #909399;
    border-top: 1px solid #ebeef5;
  }
}
</style>
