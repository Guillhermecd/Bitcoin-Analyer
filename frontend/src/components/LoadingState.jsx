import React from 'react';
import { Layout, Space, Spin, Typography } from 'antd';

const { Text } = Typography;

/** Tela de carregamento inicial, antes da primeira análise chegar. */
const LoadingState = () => (
  <Layout style={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
    <Space orientation="vertical" align="center" size="large">
      <Spin size="large" />
      <Text>Analisando Bitcoin com Fibonacci...</Text>
    </Space>
  </Layout>
);

export default LoadingState;
