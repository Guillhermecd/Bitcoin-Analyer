import React from 'react';
import { Card, Descriptions } from 'antd';
import { formatPrice } from '../utils/format';

/** Card com a análise de swing (topo/fundo recentes e o range entre eles). */
const SwingCard = ({ swingAnalysis }) => (
  <Card title="Análise de Swing" style={{ height: '100%' }}>
    <Descriptions column={1} size="small">
      <Descriptions.Item label="Swing High">
        {formatPrice(swingAnalysis.highPrice)} — há {swingAnalysis.highOccurredCandles} candles
      </Descriptions.Item>
      <Descriptions.Item label="Swing Low">
        {formatPrice(swingAnalysis.lowPrice)} — há {swingAnalysis.lowOccurredCandles} candles
      </Descriptions.Item>
      <Descriptions.Item label="Range">{formatPrice(swingAnalysis.range)}</Descriptions.Item>
    </Descriptions>
  </Card>
);

export default SwingCard;
