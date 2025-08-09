import React from 'react';
import { Typography, Card } from 'antd';

const { Title } = Typography;

const ProjectListPage: React.FC = () => {
  return (
    <div>
      <Title level={2}>🌳 项目管理</Title>
      <Card>
        <p>项目管理功能正在开发中...</p>
        <p>将包含：项目创建、进度跟踪、任务分配、工程图纸管理等功能。</p>
      </Card>
    </div>
  );
};

export default ProjectListPage;