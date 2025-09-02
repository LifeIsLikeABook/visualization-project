import PageTemplate from '@/components/PageTemplate';

export default function Page() {
  const pageName = 'Option 11';
  
  return (
    <PageTemplate 
      title={pageName}
      description={`这是${pageName}页面，用于练习和学习。`}
    >
      <div>
        sub1
      </div>
    </PageTemplate>
  );
}
