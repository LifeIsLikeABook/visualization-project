import PageTemplate from '@/components/PageTemplate';

export default function Page() {
  const pageName = '面试题练习7';
  
  return (
    <PageTemplate 
      title={pageName}
      description={`这是${pageName}页面，用于练习和学习。`}
    >
      <div>
          面试题练习7
      </div>
    </PageTemplate>
  );
}
