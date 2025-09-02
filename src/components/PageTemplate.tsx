import { Card } from 'antd';

interface PageTemplateProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export default function PageTemplate({ title, description, children }: PageTemplateProps) {
  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <h1 style={{ marginBottom: '16px', fontSize: '24px' }}>{title}</h1>
        {description && (
          <p style={{ marginBottom: '24px', color: '#666' }}>{description}</p>
        )}
        {children}
      </Card>
    </div>
  );
}