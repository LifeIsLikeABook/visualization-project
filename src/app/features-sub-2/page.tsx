import PageTemplate from '@/components/PageTemplate';

export default function Page() {
  const pageName = 'Option 12';
  
  return (
    <PageTemplate 
      title={pageName}
      description={`这是${pageName}页面，用于练习和学习。`}
    >
      <div>
          sub2
      </div>
    </PageTemplate>
  );
}
