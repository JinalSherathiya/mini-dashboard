import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Table, Input, Button, Drawer, Form,
  Popconfirm, Space, Card, message, Tag,
} from 'antd';
import {
  SearchOutlined, EditOutlined, DeleteOutlined,
  FormOutlined, SaveOutlined, CloseOutlined,
} from '@ant-design/icons';
import { fetchUsers, updateUser, deleteUser } from '../../store/slices/usersSlice';
import './UsersPage.css';


function UsersPage() {
  const dispatch = useDispatch();
  const { list: users, loading } = useSelector((state) => state.users);

  const [search, setSearch] = useState('');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [drawerForm] = Form.useForm();

  const [editingKey, setEditingKey] = useState(null);
  const [inlineValues, setInlineValues] = useState({});

  useEffect(() => {
    if (users.length === 0) dispatch(fetchUsers());
  }, [dispatch, users.length]);

   const filtered = users
    .filter((u) => {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.company?.name || '').toLowerCase().includes(q)
      );
    });

  /* ── Drawer Edit ── */
  const openDrawer = (user) => {
    setSelectedUser(user);
    drawerForm.setFieldsValue({
      name: user.name,
      email: user.email,
      company: user.company?.name || user.company,
    });
    setDrawerOpen(true);
  };

  const saveDrawer = () => {
    drawerForm.validateFields().then((vals) => {
      dispatch(
        updateUser({
          ...selectedUser,
          name: vals.name,
          email: vals.email,
          company: { ...selectedUser.company, name: vals.company },
        })
      );
      message.success('User updated successfully!');
      setDrawerOpen(false);
    });
  };

  /* ── Inline Edit ── */
  const startInline = (record) => {
    setEditingKey(record.id);
    setInlineValues({
      name: record.name,
      email: record.email,
      company: record.company?.name || record.company || '',
    });
  };

  const saveInline = (record) => {
    dispatch(
      updateUser({
        ...record,
        name: inlineValues.name,
        email: inlineValues.email,
        company: { ...record.company, name: inlineValues.company },
      })
    );
    message.success('Changes saved!');
    setEditingKey(null);
  };

  const cancelInline = () => setEditingKey(null);

  /* ── Delete ── */
  const handleDelete = (id) => {
    dispatch(deleteUser(id));
    message.success('User deleted');
  };

  /* ── Table Columns ── */
  const renderCell = (field, record) => {
    if (editingKey === record.id) {
      return (
        <Input
          size="small"
          value={inlineValues[field]}
          onChange={(e) => setInlineValues({ ...inlineValues, [field]: e.target.value })}
          style={{ minWidth: 120 }}
        />
      );
    }
    if (field === 'company') return record.company?.name || '—';
    return record[field] || '—';
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 170,
      sorter: (a, b) =>
    (a.name || "").toLowerCase().localeCompare((b.name || "").toLowerCase()),
      render: (_, record) => renderCell('name', record),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 210,
      render: (_, record) =>
        editingKey === record.id ? (
          renderCell('email', record)
        ) : (
          <>{record.email}</>
        ),
    },
    {
      title: 'Company',
      dataIndex: 'company',
      key: 'company',
      width: 160,
      sorter: (a, b) =>
    (a.company?.name || "").toLowerCase().localeCompare((b.company?.name || "").toLowerCase()),
      render: (_, record) => renderCell('company', record),
    },
    {
      title: 'Actions',
      key: 'actions',
      fixed: 'right',
      width: 240,
      render: (_, record) =>
        editingKey === record.id ? (
          <Space>
            <Button
              size="small"
              type="primary"
              icon={<SaveOutlined />}
              onClick={() => saveInline(record)}
              style={{ background: '#16a34a', borderColor: '#16a34a' }}
            >
              Save
            </Button>
            <Button size="small" icon={<CloseOutlined />} onClick={cancelInline}>
              Cancel
            </Button>
          </Space>
        ) : (
          <Space size={4}>
            <Button
              size="small"
              icon={<FormOutlined />}
              onClick={() => startInline(record)}
              style={{ color: '#0284c7', borderColor: '#bfdbfe' }}
            >
              Inline
            </Button>
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => openDrawer(record)}
              style={{ color: '#7c3aed', borderColor: '#ddd6fe' }}
            >
              Edit
            </Button>
            <Popconfirm
              title="Delete User"
              description="Are you sure you want to delete this user?"
              onConfirm={() => handleDelete(record.id)}
              okText="Yes, Delete"
              cancelText="Cancel"
              okButtonProps={{ danger: true }}
            >
              <Button size="small" danger icon={<DeleteOutlined />}>
                Delete
              </Button>
            </Popconfirm>
          </Space>
        ),
    },
  ];


  return (
    <div className="users-page">
      <Card className="toolbar-card">
        <div className="toolbar">
          <div className="toolbar-left">
            <Input
              placeholder="Search by name, email or company…"
              prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
              style={{ width: 300 }}
            />
          </div>
          <div className="toolbar-right">
            <Tag color="blue">{filtered?.length} users</Tag>
          </div>
        </div>
      </Card>

      <Card className="table-card">
        <Table
          dataSource={filtered?.map((u) => ({ ...u, key: u.id }))}
          columns={columns}
          loading={loading}
          pagination={{ pageSize: 8, showSizeChanger: true, showTotal: (t) => `Total ${t} users` }}
          scroll={{ x: 900 }}
          size="middle"
          rowClassName={(record) => (editingKey === record.id ? 'editing-row' : '')}
        />
      </Card>

      {/* Edit Drawer */}
      <Drawer
        title={
          <div style={{ fontWeight: 700, fontSize: 16 }}>
            Edit User
          </div>
        }
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={440}
        footer={
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <Button onClick={() => setDrawerOpen(false)}>Cancel</Button>
            <Button type="primary" onClick={saveDrawer} style={{ background: '#0f172a', borderColor: '#0f172a' }}>
              Save Changes
            </Button>
          </div>
        }
      >
        <Form form={drawerForm} layout="vertical" size="large">
          <Form.Item label="Full Name" name="name" rules={[{ required: true, message: 'Name is required' }]}>
            <Input placeholder="Full name" />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Valid email required' }]}>
            <Input placeholder="Email address" />
          </Form.Item>
          <Form.Item label="Company" name="company">
            <Input placeholder="Company name" />
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
}

export default UsersPage;
