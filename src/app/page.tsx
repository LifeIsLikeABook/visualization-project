import PageTemplate from '@/components/PageTemplate';
import { Card, Row, Col, Statistic } from 'antd';
import { BookOutlined, ExperimentOutlined, CodeOutlined } from '@ant-design/icons';

export default function Home() {
  return (
    <PageTemplate 
      title="练习项目"
      description="学习和练习 Next.js、ECharts、Three.js 等技术的项目。"
    >
      <Row gutter={16} style={{ marginTop: '24px' }}>
        <Col span={8}>
          <Card>
            <Statistic
              title="ECharts 练习"
              value={2}
              prefix={<BookOutlined />}
              suffix="项目"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Three.js 练习"
              value={2}
              prefix={<ExperimentOutlined />}
              suffix="项目"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="面试题练习"
              value={10}
              prefix={<CodeOutlined />}
              suffix="题目"
            />
          </Card>
        </Col>
      </Row>
      
      {/* <div style={{ marginTop: '32px' }}>
        <h3>快速开始</h3>
        <p>选择左侧菜单中的任意一个练习项目开始学习！</p>
        <ul style={{ marginTop: '16px' }}>
          <li>ECharts 练习：学习数据可视化图表</li>
          <li>Three.js 练习：学习 3D 图形和动画</li>
          <li>难点功能练习：掌握高级开发技巧</li>
          <li>TodoList 练习：练习状态管理和组件设计</li>
          <li>新特性练习：学习最新的前端技术</li>
          <li>面试题练习：巩固基础知识和算法</li>
        </ul>
      </div> */}
    </PageTemplate>
  );
}
