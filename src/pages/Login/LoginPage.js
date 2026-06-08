import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { login } from '../../store/slices/authSlice';
import '../../assets/style/LoginPage.css';

const DUMMY_CREDENTIALS = [
  { username: 'admin', password: 'admin123', name: 'Admin User', role: 'Administrator' },
];

function LoginPage() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const handleLogin = (values) => {
    setLoading(true);
    setTimeout(() => {
      const match = DUMMY_CREDENTIALS.find(
        (c) => c.username === values.username && c.password === values.password
      );
      if (match) {
        dispatch(login({ username: match.username, name: match.name, role: match.role }));
        message.success(`Welcome back, ${match.name}!`);
      } else {
        message.error('Invalid username or password!');
        setLoading(false);
      }
    }, 900);
  };

  return (
    <div className="login-page">
      <div className="login-container">
          <div className="login-card">
            <div className="card-header">
              <h2>Sign In</h2>
              <p>Enter your credentials to access the dashboard</p>
            </div>

            <Form
              form={form}
              onFinish={handleLogin}
              layout="vertical"
              initialValues={{ remember: true }}
              size="large"
            >
              <Form.Item
                label="Username"
                name="username"
                rules={[{ required: true, message: 'Please enter your username' }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="Enter username"
                  className="login-input"
                />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: 'Please enter your password' }]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="Enter password"
                  className="login-input"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  loading={loading}
                  className="login-btn"
                >
                  Sign In
                </Button>
              </Form.Item>
            </Form>

            <div className="login-hint">
              <p>Demo credentials:</p>
              <div className="hint-row"><span>Admin:</span><code>admin</code> / <code>admin123</code></div>
            </div>
          </div>
      </div>
    </div>
  );
}

export default LoginPage;
