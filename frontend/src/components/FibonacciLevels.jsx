import React from 'react';
import { Card, Row, Col, Space, Tag, Typography } from 'antd';
import { FIB_ITEMS } from '../constants/fibonacci';
import { formatPrice } from '../utils/format';

const { Text } = Typography;

/** Grid com os níveis de retração Fibonacci, destacando o nível mais próximo do preço atual. */
const FibonacciLevels = ({ fibonacci, currentPrice }) => (
  <Card title="Níveis de Retração Fibonacci">
    <Row gutter={[16, 16]}>
      {FIB_ITEMS.map((item) => {
        const levelPrice = fibonacci[item.level];
        const isActive = Math.abs(currentPrice - levelPrice) < fibonacci.high * 0.01;
        const distancePct = ((currentPrice - levelPrice) / levelPrice) * 100;
        return (
          <Col xs={24} sm={12} md={8} lg={6} key={item.level}>
            <Card
              size="small"
              style={{
                borderColor: isActive ? '#f59e0b' : undefined,
                background: isActive
                  ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, transparent 100%)'
                  : undefined
              }}
            >
              <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                <Tag color="blue">{item.name}</Tag>
                <Text type="secondary" style={{ fontSize: '0.75rem' }}>
                  {item.description}
                </Text>
              </Space>
              <div
                style={{
                  fontFamily: "'Courier New', monospace",
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  margin: '8px 0 4px'
                }}
              >
                {formatPrice(levelPrice)}
              </div>
              <Text style={{ fontSize: '0.85rem' }} type={isActive ? 'warning' : 'secondary'} strong={isActive}>
                {distancePct.toFixed(2)}% do preço
              </Text>
            </Card>
          </Col>
        );
      })}
    </Row>
  </Card>
);

export default FibonacciLevels;
