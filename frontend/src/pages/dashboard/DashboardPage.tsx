import React from 'react';
import { Card, Row, Col, Statistic, Typography } from 'antd';
import { 
  ProjectOutlined, 
  TeamOutlined, 
  ShoppingOutlined, 
  DollarOutlined 
} from '@ant-design/icons';

const { Title } = Typography;

const DashboardPage: React.FC = () => {
  return (
    <div>
      <Title level={2}>🌿 园林工程管理仪表板</Title>
      <p style={{ marginBottom: 24, color: '#666' }}>
        欢迎使用园林绿化建设工程管理系统！这里是系统概览。
      </p>
      
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总项目数"
              value={12}
              prefix={<ProjectOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="活跃项目"
              value={8}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="物料种类"
              value={156}
              prefix={<ShoppingOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总预算"
              value={2865432}
              prefix={<DollarOutlined />}
              precision={2}
              suffix="元"
              valueStyle={{ color: '#cf1322' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="最近项目" extra={<a href="#">查看更多</a>}>
            <div style={{ padding: '12px 0' }}>
              <div style={{ marginBottom: 8 }}>
                <strong>🌳 中央公园绿化项目</strong>
                <span style={{ float: 'right', color: '#52c41a' }}>进行中</span>
              </div>
              <div style={{ marginBottom: 8 }}>
                <strong>🌸 市政花园建设</strong>
                <span style={{ float: 'right', color: '#1890ff' }}>规划中</span>
              </div>
              <div style={{ marginBottom: 8 }}>
                <strong>🌿 办公楼景观设计</strong>
                <span style={{ float: 'right', color: '#722ed1' }}>已完成</span>
              </div>
            </div>
          </Card>
        </Col>
        
        <Col xs={24} lg={12}>
          <Card title="系统功能" extra={<a href="#">帮助文档</a>}>
            <div style={{ padding: '12px 0' }}>
              <div style={{ marginBottom: 12 }}>
                ✅ <strong>项目管理</strong> - 创建和跟踪工程项目
              </div>
              <div style={{ marginBottom: 12 }}>
                ✅ <strong>任务分配</strong> - 管理项目任务和团队
              </div>
              <div style={{ marginBottom: 12 }}>
                ✅ <strong>物料管理</strong> - 苗木、设备库存管理
              </div>
              <div style={{ marginBottom: 12 }}>
                ✅ <strong>财务控制</strong> - 预算和成本管理
              </div>
              <div style={{ marginBottom: 12 }}>
                ✅ <strong>质量监控</strong> - 工程质量检查和评估
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;