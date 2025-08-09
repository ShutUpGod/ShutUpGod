import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Spin } from 'antd'
import { Helmet } from 'react-helmet-async'

import { RootState } from './store'
import BasicLayout from './components/layouts/BasicLayout'
import LoginPage from './pages/auth/LoginPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import ProjectListPage from './pages/projects/ProjectListPage'
import ProjectDetailPage from './pages/projects/ProjectDetailPage'
import TaskListPage from './pages/tasks/TaskListPage'
import MaterialListPage from './pages/materials/MaterialListPage'
import SupplierListPage from './pages/suppliers/SupplierListPage'
import ExpenseListPage from './pages/expenses/ExpenseListPage'
import AttendancePage from './pages/attendance/AttendancePage'
import QualityListPage from './pages/quality/QualityListPage'
import ReportListPage from './pages/reports/ReportListPage'
import UserListPage from './pages/users/UserListPage'
import ProfilePage from './pages/profile/ProfilePage'
import NotFoundPage from './pages/error/NotFoundPage'

// 受保护的路由组件
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((state: RootState) => state.auth)

  if (loading) {
    return (
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}>
        <Spin size="large" tip="加载中..." />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

const App: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>园林绿化工程管理系统</title>
        <meta name="description" content="专业的园林绿化建设工程管理系统" />
        <meta name="keywords" content="园林,绿化,工程管理,项目管理,施工管理" />
      </Helmet>
      
      <Routes>
        {/* 登录页面 */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* 主应用路由 */}
        <Route path="/" element={
          <ProtectedRoute>
            <BasicLayout />
          </ProtectedRoute>
        }>
          {/* 重定向到仪表板 */}
          <Route index element={<Navigate to="/dashboard" replace />} />
          
          {/* 仪表板 */}
          <Route path="dashboard" element={<DashboardPage />} />
          
          {/* 项目管理 */}
          <Route path="projects" element={<ProjectListPage />} />
          <Route path="projects/:id" element={<ProjectDetailPage />} />
          
          {/* 任务管理 */}
          <Route path="tasks" element={<TaskListPage />} />
          
          {/* 物料管理 */}
          <Route path="materials" element={<MaterialListPage />} />
          <Route path="suppliers" element={<SupplierListPage />} />
          
          {/* 财务管理 */}
          <Route path="expenses" element={<ExpenseListPage />} />
          
          {/* 人员管理 */}
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="users" element={<UserListPage />} />
          
          {/* 质量管理 */}
          <Route path="quality" element={<QualityListPage />} />
          
          {/* 报表管理 */}
          <Route path="reports" element={<ReportListPage />} />
          
          {/* 个人中心 */}
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        
        {/* 404页面 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App