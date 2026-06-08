import { createSlice } from '@reduxjs/toolkit';

const MOCK_PROJECTS = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description: 'Full-stack online shopping site with payment integration',
    status: 'active',
  },
  {
    id: 2,
    name: 'Mobile App Redesign',
    description: 'Complete UX/UI overhaul for iOS and Android apps',
    status: 'pending',
  },
  {
    id: 3,
    name: 'Data Analytics Dashboard',
    description: 'Business intelligence portal with real-time charts',
    status: 'completed',
  },
  {
    id: 4,
    name: 'API Gateway Service',
    description: 'Microservices orchestration and rate-limiting layer',
    status: 'on-hold',
  },
  {
    id: 5,
    name: 'CRM System',
    description: 'Customer relationship management with pipeline tracking',
    status: 'active',
  },
];

const projectsSlice = createSlice({
  name: 'projects',
  initialState: {
    list: MOCK_PROJECTS,
  },
  reducers: {
    addProject(state, action) {
      state.list.push({ ...action.payload, id: Date.now() });
    },
  },
});

export const { addProject } = projectsSlice.actions;
export default projectsSlice.reducer;
