import React from 'react';
import { Tag } from 'antd';

const STATUS_CONFIG = {
  active:    { color: 'success',   label: 'Active'     },
  pending:   { color: 'warning',   label: 'Pending'    },
  completed: { color: 'processing',label: 'Completed'  },
  'on-hold': { color: 'default',   label: 'On Hold'    },
};

function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || { color: 'default', label: status };
  return <Tag color={config.color} style={{ borderRadius: 20, fontWeight: 600, fontSize: 12 }}>{config.label}</Tag>;
}

export default StatusBadge;
