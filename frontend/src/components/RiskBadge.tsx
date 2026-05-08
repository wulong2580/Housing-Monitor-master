import { Badge } from 'antd';

interface RiskBadgeProps {
  level: number;
}

function RiskBadge({ level }: RiskBadgeProps) {
  const config = {
    1: { status: 'error', text: '严重风险' },
    2: { status: 'warning', text: '较大风险' },
    3: { status: 'success', text: '一般风险' },
  };

  const { status, text } = config[level as keyof typeof config] || config[3];

  return <Badge status={status as any} text={text} />;
}

export default RiskBadge;
