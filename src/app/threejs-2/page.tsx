import PageTemplate from '@/components/PageTemplate';

export default function Page() {
  const pageName = 'ThreeJS练习2';
  
  return (
    <PageTemplate 
      title={pageName}
      description={`这是${pageName}页面，用于练习和学习。`}
    >
      <div>
        threejs练习2
      </div>
    </PageTemplate>
  );
}
