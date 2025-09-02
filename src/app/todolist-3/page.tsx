import PageTemplate from '@/components/PageTemplate';

export default function Page() {
  const pageName = 'TodoList练习3';
  
  return (
    <PageTemplate 
      title={pageName}
      description={`这是${pageName}页面，用于练习和学习。`}
    >
      <div>
          增删改查练习3
      </div>
    </PageTemplate>
  );
}
