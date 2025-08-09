import React from 'react';
import { Outlet } from 'react-router-dom';
import { Layout, Menu, Typography } from 'antd';
import {
  DashboardOutlined,
  ProjectOutlined,
  TeamOutlined,
  ShoppingOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  SafetyOutlined,
  FileTextOutlined,
  BarChartOutlined,
  UserOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const BasicLayout: React.FC = () => {
  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: '仪表板',
    },
    {
      key: '/projects',
      icon: <ProjectOutlined />,
      label: '项目管理',
    },
    {
      key: '/tasks',
      icon: <TeamOutlined />,
      label: '任务管理',
    },
    {
      key: '/materials',
      icon: <ShoppingOutlined />,
      label: '物料管理',
    },
    {
      key: '/expenses',
      icon: <DollarOutlined />,
      label: '财务管理',
    },
    {
      key: '/attendance',
      icon: <ClockCircleOutlined />,
      label: '考勤管理',
    },
    {
      key: '/quality',
      icon: <SafetyOutlined />,
      label: '质量管理',
    },
    {
      key: '/reports',
      icon: <BarChartOutlined />,
      label: '报表管理',
    },
    {
      key: '/users',
      icon: <UserOutlined />,
      label: '用户管理',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        theme="dark"
        breakpoint="lg"
        collapsedWidth="0"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
        }}
      >
        <div style={{ 
          height: 64, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          borderBottom: '1px solid #303030'
        }}>
          <Title level={4} style={{ color: '#52c41a', margin: 0 }}>
            🌿 园林管理
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['/dashboard']}
          items={menuItems}
        />
      </Sider>
      
      <Layout style={{ marginLeft: 200 }}>
        <Header style={{ 
          padding: '0 24px', 
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 1px 4px rgba(0,21,41,.08)'
        }}>
          <Title level={4} style={{ margin: 0, color: '#1890ff' }}>
            园林绿化建设工程管理系统
          </Title>
          <div style={{ color: '#666' }}>
            欢迎使用！
          </div>
        </Header>
        
        <Content style={{ 
          margin: '24px 16px 0', 
          overflow: 'initial',
          backgroundColor: '#f0f2f5'
        }}>
          <div style={{ 
            padding: 24, 
            minHeight: 360,
            backgroundColor: '#fff',
            borderRadius: 8
          }}>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default BasicLayout;