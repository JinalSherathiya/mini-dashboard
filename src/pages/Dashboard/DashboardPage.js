import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Card, Spin } from 'antd';
import {
  TeamOutlined,
  ProjectOutlined,
  CheckCircleOutlined,
  RocketOutlined,
} from '@ant-design/icons';
import { fetchUsers } from '../../store/slices/usersSlice';
import './DashboardPage.css';


function StatCard({ icon, label, value, color, bg }) {
  return (
    <Card className="stat-card" bodyStyle={{ padding: '20px 24px' }}>
      <div className="stat-card-inner">
        <div className="stat-icon-wrap" style={{ background: bg }}>
          {React.cloneElement(icon, { style: { fontSize: 22, color } })}
        </div>
        <div>
          <div className="stat-label">{label}</div>
          <div className="stat-value">{value}</div>
        </div>
      </div>
    </Card>
  );
}

function DashboardPage() {
  const dispatch = useDispatch();
  const { list: users, loading } = useSelector((state) => state.users);
  const { list: projects } = useSelector((state) => state.projects);

  useEffect(() => {
    if (users.length === 0) {
      dispatch(fetchUsers());
    }
  }, [dispatch, users.length]);

  const activeProjects = projects.filter((p) => p.status === 'active').length;
  const completedProjects = projects.filter((p) => p.status === 'completed').length;

  return (
    <div className="dashboard-page">
      <Row gutter={[16, 16]} className="stats-row">
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<TeamOutlined />}
            label="Total Users"
            value={loading ? <Spin size="small" /> : users.length}
            color="#0284c7"
            bg="#eff6ff"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<ProjectOutlined />}
            label="Total Projects"
            value={projects.length}
            color="#16a34a"
            bg="#f0fdf4"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<RocketOutlined />}
            label="Active Projects"
            value={activeProjects}
            color="#d97706"
            bg="#fff7ed"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<CheckCircleOutlined />}
            label="Completed"
            value={completedProjects}
            color="#7c3aed"
            bg="#faf5ff"
          />
        </Col>
      </Row>
    </div>
  );
}

export default DashboardPage;
