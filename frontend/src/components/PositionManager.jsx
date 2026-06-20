import React, { useState } from 'react';
import { Card, Form, Row, Col, InputNumber, Alert, Typography, Space, Tag, Descriptions } from 'antd';
import { calculatePositionRecommendation } from '../utils/position';
import { getSignalColor } from '../utils/signal';
import { formatPrice } from '../utils/format';

const { Title } = Typography;

/** Seção de gestão de posição: o usuário informa o quanto possui e recebe uma recomendação de trade. */
const PositionManager = ({ data }) => {
  const [btcHolding, setBtcHolding] = useState(null);
  const [usdAvailable, setUsdAvailable] = useState(null);

  const recommendation = calculatePositionRecommendation({ data, btcHolding, usdAvailable });

  return (
    <Card title="Gestão de Posição">
      <Form layout="vertical">
        <Row gutter={24}>
          <Col xs={24} sm={12}>
            <Form.Item label="Quantidade de BTC que você possui">
              <InputNumber
                style={{ width: '100%' }}
                min={0}
                step={0.0001}
                placeholder="0.00"
                value={btcHolding}
                onChange={setBtcHolding}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item label="Saldo USD disponível para compra">
              <InputNumber
                style={{ width: '100%' }}
                min={0}
                step={0.01}
                placeholder="0.00"
                prefix="$"
                value={usdAvailable}
                onChange={setUsdAvailable}
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>

      {recommendation.status === 'EMPTY' && (
        <Alert
          type="info"
          showIcon
          title="Informe sua posição em BTC e/ou saldo em USD para receber uma recomendação."
        />
      )}

      {recommendation.status === 'WAIT' && (
        <Alert
          type="warning"
          showIcon
          title="⏳ Sinal atual é HOLD — aguarde um sinal de compra ou venda antes de movimentar sua posição."
        />
      )}

      {recommendation.status === 'NO_FUNDS' && (
        <Alert type="warning" showIcon title={recommendation.message} />
      )}

      {recommendation.status === 'RECOMMEND' && (
        <Card size="small" style={{ borderLeft: `4px solid ${getSignalColor(recommendation.action)}` }}>
          <Space style={{ width: '100%', justifyContent: 'space-between' }} wrap>
            <Title level={5} style={{ margin: 0, color: getSignalColor(recommendation.action) }}>
              {recommendation.action === 'BUY' ? 'Recomendação de Compra' : 'Recomendação de Venda'}
            </Title>
            <Tag color={recommendation.risk === 'alto' ? 'red' : 'orange'}>
              Risco {recommendation.risk}
            </Tag>
          </Space>
          <Descriptions column={{ xs: 1, sm: 3 }} style={{ marginTop: 12 }}>
            <Descriptions.Item label="Valor recomendado (USD)">
              {formatPrice(recommendation.recommendedUSD)}
            </Descriptions.Item>
            <Descriptions.Item label="Equivalente em BTC">
              {recommendation.recommendedBTC.toFixed(6)} BTC
            </Descriptions.Item>
            <Descriptions.Item label="% do portfólio total">
              {recommendation.tradePctOfPortfolio.toFixed(2)}%
            </Descriptions.Item>
          </Descriptions>
        </Card>
      )}
    </Card>
  );
};

export default PositionManager;
