import { Card } from 'antd';
import ReactECharts from 'echarts-for-react';

interface ChartContainerProps {
  title: string;
  extra?: React.ReactNode;
  loading?: boolean;
  children: ReactECharts;
  height?: number | string;
}

function ChartContainer({ title, extra, loading, children, height = 400 }: ChartContainerProps) {
  return (
    <Card title={title} extra={extra} loading={loading}>
      <ReactECharts
        option={children.props.option}
        style={{ height: typeof height === 'number' ? `${height}px` : height }}
        opts={{ renderer: 'canvas' }}
      />
    </Card>
  );
}

export default ChartContainer;
