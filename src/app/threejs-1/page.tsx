import PageTemplate from '@/components/PageTemplate';

export default function Page() {
  const pageName = 'ThreeJS练习1';
  
  return (
    <PageTemplate 
      title={pageName}
      description={`这是${pageName}页面，用于练习和学习。`}
    >
      <div>
          threejs练习1
      </div>
    </PageTemplate>
  );
}
