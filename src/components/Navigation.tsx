'use client';

import React from 'react';
import { Menu, Layout } from 'antd';
import {
  HomeOutlined,
  PieChartOutlined,
  DesktopOutlined,
  ContainerOutlined,
  MailOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import { useRouter, usePathname } from 'next/navigation';

const { Sider } = Layout;

const menuItems = [
  { key: 'home', icon: <HomeOutlined />, label: '首页' },
  { 
    key: 'echarts', 
    icon: <PieChartOutlined />, 
    label: 'echarts练习',
    children: [
      { key: 'echarts-1', label: 'echarts练习1' },
      { key: 'echarts-2', label: 'echarts练习2' },
    ]
  },
  { 
    key: 'threejs', 
    icon: <DesktopOutlined />, 
    label: 'threejs练习', 
    children: [
      { key: 'threejs-1', label: 'threejs练习1' },
      { key: 'threejs-2', label: 'threejs练习2' },
    ]
  },
  { 
    key: 'difficult', 
    icon: <ContainerOutlined />, 
    label: '难点功能练习',
    children: [
      { key: 'difficult-1', label: '难点练习1' },
      { key: 'difficult-2', label: '难点练习2' },
    ]
  },
  {
    key: 'todolist',
    label: 'todolist练习',
    icon: <MailOutlined />,
    children: [
      { key: 'todolist-1', label: 'todolist练习1' },
      { key: 'todolist-2', label: 'todolist练习2' },
      { key: 'todolist-3', label: 'todolist练习3' },
      { key: 'todolist-4', label: 'todolist练习4' },
    ],
  },
  {
    key: 'features',
    label: '新特性练习',
    icon: <AppstoreOutlined />,
    children: [
      { key: 'features-1', label: '新特性练习1' },
      { key: 'features-2', label: '新特性练习2' },
      {
        key: 'features-sub',
        label: '写着玩',
        children: [
          { key: 'features-sub-1', label: '写着玩1' },
          { key: 'features-sub-2', label: '写着玩2' },
        ],
      },
    ],
  },
  {
    key: 'interview',
    label: '面试题练习',
    icon: <AppstoreOutlined />,
    children: [
      { key: 'interview-1', label: '面试题练习1' },
      { key: 'interview-2', label: '面试题练习2' },
      { key: 'interview-3', label: '面试题练习3' },
      { key: 'interview-4', label: '面试题练习4' },
      { key: 'interview-5', label: '面试题练习5' },
      { key: 'interview-6', label: '面试题练习6' },
      { key: 'interview-7', label: '面试题练习7' },
      { key: 'interview-8', label: '面试题练习8' },
      { key: 'interview-9', label: '面试题练习9' },
      { key: 'interview-10', label: '面试题练习10' },
    ],
  },
];

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);

  const handleMenuClick = ({ key }: { key: string }) => {
    if (key === 'home') {
      router.push('/');
    } else {
      router.push(`/${key}`);
    }
  };

  const getSelectedKeys = () => {
    if (pathname === '/') return ['home'];
    return [pathname.slice(1)];
  };

  return (
    <Sider 
      collapsible 
      collapsed={collapsed} 
      onCollapse={setCollapsed}
      theme="light"
      style={{
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div 
        style={{ 
          height: 32, 
          margin: 16, 
          background: 'rgba(255, 255, 255, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          flexShrink: 0,
        }}
      >
        {!collapsed ? '练习项目' : 'LP'}
      </div>
      <Menu
        theme="light"
        mode="inline"
        selectedKeys={getSelectedKeys()}
        items={menuItems}
        onClick={handleMenuClick}
        style={{
          border: 'none',
          height: 'calc(100vh - 80px)',
          overflow: 'auto',
        }}
      />
    </Sider>
  );
}