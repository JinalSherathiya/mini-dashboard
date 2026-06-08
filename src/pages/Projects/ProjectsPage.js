import React  from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Table, Input, Select, Button, Form,
  Card, message, Typography, Tag, Row, Col,
} from 'antd';
import {
  PlusOutlined
} from '@ant-design/icons';
import { addProject } from '../../store/slices/projectsSlice';
import StatusBadge from '../../utils/StatusBadge';
import './ProjectsPage.css';

const { Text } = Typography;

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
  { value: 'on-hold', label: 'On Hold' },
];

function ProjectsPage() {
  const dispatch = useDispatch();
  const { list: projects } = useSelector((state) => state.projects);

  const [addForm] = Form.useForm();

  const handleAdd = (vals) => {
    dispatch(addProject(vals));
    message.success('Project added successfully!');
    addForm.resetFields();
    addForm.setFieldValue('status', 'pending');
  };


  const columns = [
    {
      title: 'Project Name',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (_, record) =>
          <Text strong>{record.name}</Text>
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      render: (_, record) =><Text type="secondary">{record.description}</Text>
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 140,
      render: (_, record) =>
          <StatusBadge status={record.status} />
    },
  ];

  return (
    <div className="projects-page">

      <Card
        className="add-form-card"
        title={<span style={{ fontWeight: 700 }}> Add New Project</span>}
      >
        <Form
          form={addForm}
          onFinish={handleAdd}
          layout="vertical"
          initialValues={{ status: 'pending' }}
        >
          <Row gutter={[16, 0]}>
            <Col xs={24} sm={8}>
              <Form.Item
                label="Project Name"
                name="name"
                rules={[{ required: true, message: 'Name is required' }]}
              >
                <Input placeholder="e.g. New Website Redesign" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={10}>
              <Form.Item
                label="Description"
                name="description"
                rules={[{ required: true, message: 'Description is required' }]}
              >
                <Input placeholder="Short description of the project" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={4}>
              <Form.Item label="Status" name="status">
                <Select options={STATUS_OPTIONS} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={2} style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 24 }}>
              <Form.Item style={{ margin: 0, width: '100%' }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<PlusOutlined />}
                  block
                  style={{ background: '#0f172a', borderColor: '#0f172a' }}
                >
                  Add
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

      <Card
        className="table-card"
        title={
          <span style={{ fontWeight: 700 }}>
            All Projects <Tag color="blue" style={{ marginLeft: 8 }}>{projects.length} total</Tag>
          </span>
        }
      >
        <Table
          dataSource={projects.map((p) => ({ ...p, key: p.id }))}
          columns={columns}
          pagination={{ pageSize: 8, showSizeChanger: true, showTotal: (t) => `Total ${t} projects` }}
          scroll={{ x: 800 }}
          size="middle"
        />
      </Card>
    </div>
  );
}

export default ProjectsPage;
