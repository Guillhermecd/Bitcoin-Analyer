import React from 'react';
import { Card, Statistic, Space, Typography } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

const { Text } = Typography;

/** Card de preço atual, alimentado pelo preço em tempo real (WebSocket) com fallback para o da análise. */
const PriceCard = ({ price, direction, timestamp }) => (
  <Card title="Preço Atual" style={{ height: '100%' }}>
    <Statistic
      value={price}
      precision={2}
      prefix="$"
      formatter={(value) =>
        Number(value).toLocaleString('pt-BR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })
      }
      styles={{
        content: {
          fontFamily: "'Courier New', monospace",
          color: direction === 'down' ? '#ef4444' : direction === 'up' ? '#10b981' : undefined
        }
      }}
      suffix={
        direction === 'up' ? (
          <ArrowUpOutlined style={{ color: '#10b981', fontSize: '1rem' }} />
        ) : direction === 'down' ? (
          <ArrowDownOutlined style={{ color: '#ef4444', fontSize: '1rem' }} />
        ) : null
      }
    />
    <Space style={{ marginTop: 12 }} orientation="vertical" size={0}>
      <Text strong>BTC/USDT</Text>
      <Text type="secondary" style={{ fontSize: '0.85rem' }}>
        {new Date(timestamp).toLocaleString('pt-BR')}
      </Text>
    </Space>
  </Card>
);

export default PriceCard;
