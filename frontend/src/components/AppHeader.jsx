import React from 'react';
import { Layout, Typography, Space, Tag, Badge } from 'antd';

const { Header } = Layout;
const { Title, Text } = Typography;

/** Cabeçalho do app: título, badge de timeframe, status do tempo real e última atualização. */
const AppHeader = ({ wsConnected, lastUpdate }) => (
  <Header
    style={{
      height: 'auto',
      padding: '20px 24px',
      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
      borderLeft: '4px solid #10b981',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 16
    }}
  >
    <div>
      <Title level={3} style={{ margin: 0 }}>
        📊 Bitcoin Fibonacci Analyzer
      </Title>
      <Text type="secondary">Análise automática com níveis de retração Fibonacci</Text>
    </div>
    <Space orientation="vertical" align="end" size={4}>
      <Space>
        <Tag color="green">4H Timeframe</Tag>
        <Badge
          status={wsConnected ? 'success' : 'error'}
          text={wsConnected ? 'Tempo real' : 'Reconectando...'}
        />
      </Space>
      <Text type="secondary" style={{ fontSize: '0.85rem' }}>
        Atualizado: {lastUpdate}
      </Text>
    </Space>
  </Header>
);

export default AppHeader;
