'use client';

import { Layout } from 'antd';
import Navigation from "@/components/Navigation";

const { Content } = Layout;

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Navigation />
      <Layout style={{ marginLeft: 200 }}>
        <Content>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}