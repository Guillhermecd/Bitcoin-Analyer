import React from 'react';
import { Card, Typography, Space, Descriptions } from 'antd';
import { getSignalColor, getStrengthLabel } from '../utils/signal';
import { formatPrice } from '../utils/format';

const { Title, Text } = Typography;

/** Card principal com o sinal atual (BUY/SELL/HOLD) e seus detalhes. */
const SignalCard = ({ signal }) => (
  <Card style={{ borderLeft: `4px solid ${getSignalColor(signal.type)}` }}>
    <Space style={{ width: '100%', justifyContent: 'space-between' }} wrap>
      <Title level={3} style={{ margin: 0, color: getSignalColor(signal.type) }}>
        {signal.type}
      </Title>
      <Text strong>{getStrengthLabel(signal.strength)}</Text>
    </Space>
    <Text type="secondary" italic style={{ display: 'block', margin: '12px 0' }}>
      {signal.reason}
    </Text>
    <Descriptions column={{ xs: 1, sm: 2, md: 4 }}>
      <Descriptions.Item label="Nível Fibonacci">{signal.level || '—'}</Descriptions.Item>
      {signal.price && (
        <Descriptions.Item label="Preço de Entrada">{formatPrice(signal.price)}</Descriptions.Item>
      )}
      {signal.target && (
        <Descriptions.Item label="Target">{formatPrice(signal.target)}</Descriptions.Item>
      )}
      {signal.stopLoss && (
        <Descriptions.Item label="Stop Loss">{formatPrice(signal.stopLoss)}</Descriptions.Item>
      )}
    </Descriptions>
  </Card>
);

export default SignalCard;
