import React from 'react';
import { Layout, Row, Col, Space, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

import { useAnalysis } from './hooks/useAnalysis';
import { useLivePrice } from './hooks/useLivePrice';

import AppHeader from './components/AppHeader';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import SignalCard from './components/SignalCard';
import PriceCard from './components/PriceCard';
import SwingCard from './components/SwingCard';
import FibonacciLevels from './components/FibonacciLevels';
import PositionManager from './components/PositionManager';
import CandleChart from './components/CandleChart';

const { Content } = Layout;

/**
 * Container principal: orquestra os dados (análise + preço em tempo real)
 * e compõe as seções de apresentação. Sem lógica de negócio inline.
 */
const BitcoinAnalyzer = () => {
  const { data, loading, error, lastUpdate, refetch } = useAnalysis();
  const { livePrice, priceDirection, wsConnected } = useLivePrice();

  if (loading && !data) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  if (!data) return null;

  const displayPrice = livePrice ?? data.currentPrice;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AppHeader wsConnected={wsConnected} lastUpdate={lastUpdate} />

      <Content style={{ maxWidth: 1400, margin: '0 auto', width: '100%', padding: 24 }}>
        <Space orientation="vertical" size={24} style={{ width: '100%' }}>
          <SignalCard signal={data.signal} />

          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <PriceCard price={displayPrice} direction={priceDirection} timestamp={data.timestamp} />
            </Col>
            <Col xs={24} md={12}>
              <SwingCard swingAnalysis={data.swingAnalysis} />
            </Col>
          </Row>

          <FibonacciLevels fibonacci={data.fibonacci} currentPrice={data.currentPrice} />

          <PositionManager data={data} />

          <CandleChart priceHistory={data.priceHistory} />

          <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0' }}>
            <Button type="primary" size="large" icon={<ReloadOutlined />} loading={loading} onClick={refetch}>
              {loading ? 'Atualizando...' : 'Atualizar Análise'}
            </Button>
          </div>
        </Space>
      </Content>
    </Layout>
  );
};

export default BitcoinAnalyzer;
