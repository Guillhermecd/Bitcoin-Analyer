import React from 'react';
import { Layout, Button, Result } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

/** Tela de erro exibida quando a busca da análise falha. */
const ErrorState = ({ message, onRetry }) => (
  <Layout style={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
    <Result
      status="error"
      title="Erro ao conectar"
      subTitle={message}
      extra={
        <Button type="primary" icon={<ReloadOutlined />} onClick={onRetry}>
          Tentar Novamente
        </Button>
      }
    />
  </Layout>
);

export default ErrorState;
