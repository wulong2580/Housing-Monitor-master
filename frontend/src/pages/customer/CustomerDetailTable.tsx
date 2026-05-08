import { Card, Table, Tag, Select } from 'antd';
import { useState } from 'react';
import type { ColumnsType } from 'antd/es/table';

interface CustomerRecord {
  key: string;
  name: string;
  age: number;
  gender: string;
  occupation: string;
  income: string;
  need: string;
  budget: string;
  focus: string[];
  region: string;
}

function CustomerDetailTable() {
  const [needFilter, setNeedFilter] = useState<string | undefined>();

  const columns: ColumnsType<CustomerRecord> = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      width: 100,
    },
    {
      title: '年龄',
      dataIndex: 'age',
      key: 'age',
      width: 80,
      sorter: (a, b) => a.age - b.age,
    },
    {
      title: '性别',
      dataIndex: 'gender',
      key: 'gender',
      width: 80,
    },
    {
      title: '职业',
      dataIndex: 'occupation',
      key: 'occupation',
      width: 120,
    },
    {
      title: '收入水平',
      dataIndex: 'income',
      key: 'income',
      width: 100,
      render: (income: string) => {
        const color = income === '高' ? 'red' : income === '中高' ? 'orange' : income === '中' ? 'blue' : 'green';
        return <Tag color={color}>{income}</Tag>;
      },
    },
    {
      title: '购房需求',
      dataIndex: 'need',
      key: 'need',
      width: 100,
      filters: [
        { text: '刚需', value: '刚需' },
        { text: '改善性', value: '改善性' },
        { text: '学区', value: '学区' },
        { text: '投资型', value: '投资型' },
      ],
      onFilter: (value, record) => record.need === value,
    },
    {
      title: '预算范围',
      dataIndex: 'budget',
      key: 'budget',
      width: 120,
      sorter: (a, b) => parseInt(a.budget) - parseInt(b.budget),
    },
    {
      title: '关注点',
      dataIndex: 'focus',
      key: 'focus',
      width: 200,
      render: (focus: string[]) => (
        <>
          {focus.map((f) => (
            <Tag key={f} color="blue">{f}</Tag>
          ))}
        </>
      ),
    },
    {
      title: '意向区域',
      dataIndex: 'region',
      key: 'region',
      width: 100,
    },
  ];

  const mockData: CustomerRecord[] = [
    { key: '1', name: '张*', age: 28, gender: '男', occupation: '软件工程师', income: '中高', need: '刚需', budget: '120', focus: ['价格', '交通'], region: '环翠区' },
    { key: '2', name: '李*', age: 32, gender: '女', occupation: '教师', income: '中', need: '学区', budget: '150', focus: ['学区', '配套'], region: '环翠区' },
    { key: '3', name: '王*', age: 35, gender: '男', occupation: '金融', income: '高', need: '改善性', budget: '200', focus: ['地段', '品质'], region: '环翠区' },
    { key: '4', name: '赵*', age: 26, gender: '女', occupation: '医生', income: '中高', need: '刚需', budget: '100', focus: ['价格', '户型'], region: '文登区' },
    { key: '5', name: '刘*', age: 38, gender: '男', occupation: '企业主', income: '高', need: '享受型', budget: '300', focus: ['品质', '环境'], region: '环翠区' },
    { key: '6', name: '陈*', age: 30, gender: '女', occupation: '公务员', income: '中', need: '改善性', budget: '160', focus: ['户型', '配套'], region: '文登区' },
    { key: '7', name: '杨*', age: 42, gender: '男', occupation: '律师', income: '高', need: '投资型', budget: '250', focus: ['地段', '升值'], region: '环翠区' },
    { key: '8', name: '周*', age: 29, gender: '女', occupation: '会计', income: '中', need: '刚需', budget: '110', focus: ['价格', '交通'], region: '荣成市' },
    { key: '9', name: '吴*', age: 55, gender: '男', occupation: '退休', income: '中', need: '养老型', budget: '90', focus: ['环境', '医疗'], region: '乳山市' },
    { key: '10', name: '郑*', age: 33, gender: '女', occupation: '销售', income: '中高', need: '改善性', budget: '180', focus: ['户型', '学区'], region: '环翠区' },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>客户群体细化表</h1>

      <Card>
        <Table
          columns={columns}
          dataSource={mockData}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
        />
      </Card>

      <Card title="数据说明" style={{ marginTop: 16 }}>
        <p>• 客户信息已脱敏处理，姓名用*代替</p>
        <p>• 关注点按照客户提及频次排序</p>
        <p>• 预算范围单位为万元</p>
        <p>• 数据更新时间: 2024年1月</p>
      </Card>
    </div>
  );
}

export default CustomerDetailTable;
