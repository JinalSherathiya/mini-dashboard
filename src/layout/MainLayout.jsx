import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Layout, Menu, Avatar, Dropdown,
  Typography, Breadcrumb,
} from 'antd';
import {
  DashboardOutlined,
  TeamOutlined,
  ProjectOutlined,
  LogoutOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { logout } from '../store/slices/authSlice';
import '../assets/style/MainLayout.css';

const { Sider, Header, Content } = Layout;
const { Text } = Typography;

const MENU_ITEMS = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/users',     icon: <TeamOutlined />,      label: 'Users'      },
  { key: '/projects',  icon: <ProjectOutlined />,   label: 'Projects'   },
];

const PAGE_LABELS = {
  '/dashboard': 'Dashboard',
  '/users':     'User Management',
  '/projects':  'Project Management',
};

function MainLayout() {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const location  = useLocation();
  const user      = useSelector((state) => state.auth.user);

  const currentPath  = location.pathname;
  const pageLabel    = PAGE_LABELS[currentPath] || 'Dashboard';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: user?.name || 'Admin',
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <Layout className="main-layout">

      <Sider
        trigger={null}
        collapsible
        width={220}
        collapsedWidth={64}
        className="sidebar"
      >
        <div className="sidebar-logo" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
            <div className="logo-full">
                <div className="logo-title">Dashboard</div>
                <div className="logo-sub">Admin Panel</div>
            </div>
        </div>

        <Menu
          mode="inline"
          selectedKeys={[currentPath]}
          items={MENU_ITEMS}
          onClick={({ key }) => navigate(key)}
          className="sidebar-menu"
        />

        <div className="sidebar-bottom">
          <div
            className="logout-btn"
            onClick={handleLogout}
          >
            <LogoutOutlined style={{ fontSize: 16 }} />
            <span>Logout</span>
          </div>
        </div>
      </Sider>

      <Layout className="layout-right">

        <Header className="app-header">
          <div className="header-left">
            <Breadcrumb
              style={{ marginLeft: 12 }}
              items={[
                { title: 'Home', onClick: () => navigate('/dashboard'), className: 'breadcrumb-link' },
                { title: pageLabel },
              ]}
            />
          </div>

          <div className="header-right">
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
              <div className="user-info">
                <Avatar
                  size={34}
                  icon={<UserOutlined />}
                  style={{ background: '#0f172a', cursor: 'pointer' }}
                />
                <div className="user-text">
                  <Text strong style={{ fontSize: 13, display: 'block', lineHeight: 1.2 }}>
                    {user?.name || 'Admin'}
                  </Text>
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    Administrator
                  </Text>
                </div>
              </div>
            </Dropdown>
          </div>
        </Header>

        {/* Page content rendered by React Router <Outlet> */}
        <Content className="page-content">
          <div className="page-title-bar">
            <h1 className="page-heading">{pageLabel}</h1>
          </div>
          <Outlet />
        </Content>

      </Layout>
    </Layout>
  );
}

export default MainLayout;
