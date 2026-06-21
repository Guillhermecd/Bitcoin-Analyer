import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout, Card, Row, Col, Typography, Space, Button, Tag, Spin, Alert } from 'antd';
import {
  LogoutOutlined,
  LineChartOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  MailOutlined
} from '@ant-design/icons';

import { useAuth } from '../context/AuthContext';
import { getMe } from '../services/authApi';
import { getSummary } from '../services/marketApi';
import { formatPrice } from '../utils/format';

const { Content, Header } = Layout;
const { Title, Text } = Typography;

/** Página inicial pós-login: dados do usuário + variações recentes do BTC. */
const HomePage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(user);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [meResult, summaryResult] = await Promise.all([getMe(), getSummary()]);
      setProfile(meResult.user);
      setSummary(summaryResult);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Não foi possível carregar os dados.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isUp = (summary?.changePercent ?? 0) >= 0;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          height: 'auto',
          padding: '20px 24px',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
          borderLeft: '4px solid #10b981',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0 }}>
            👋 Olá, {profile?.name ?? 'usuário'}
          </Title>
          <Text type="secondary">Bem-vindo de volta</Text>
        </div>
        <Space>
          <Link to="/analysis">
            <Button icon={<LineChartOutlined />}>Análise completa</Button>
          </Link>
          <Button icon={<LogoutOutlined />} onClick={handleLogout}>
            Sair
          </Button>
        </Space>
      </Header>

      <Content style={{ maxWidth: 1000, margin: '0 auto', width: '100%', padding: 24 }}>
        <Space orientation="vertical" size={24} style={{ width: '100%', display: 'flex' }}>
          {error && <Alert type="error" message={error} showIcon />}

          <Card title="Sua conta">
            <Space orientation="vertical" size={8}>
              <Space>
                <UserOutlined />
                <Text strong>{profile?.name}</Text>
              </Space>
              <Space>
                <MailOutlined />
                <Text type="secondary">{profile?.email}</Text>
              </Space>
            </Space>
          </Card>

          <Card title="Bitcoin agora">
            {loading && !summary ? (
              <Space style={{ width: '100%', justifyContent: 'center', padding: 24 }}>
                <Spin />
              </Space>
            ) : summary ? (
              <Row gutter={[24, 24]}>
                <Col xs={24} sm={12}>
                  <Text type="secondary">Preço atual (BTC/USDT)</Text>
                  <Title level={2} style={{ margin: '4px 0', fontFamily: "'Courier New', monospace" }}>
                    {formatPrice(summary.currentPrice)}
                  </Title>
                  <Tag color={isUp ? 'green' : 'red'} icon={isUp ? <ArrowUpOutlined /> : <ArrowDownOutlined />}>
                    {summary.changePercent.toFixed(2)}% (últimas {summary.recentCandles.length}h)
                  </Tag>
                </Col>
                <Col xs={24} sm={12}>
                  <Text type="secondary">Últimas variações</Text>
                  <Space orientation="vertical" size={8} style={{ width: '100%', marginTop: 8, display: 'flex' }}>
                    {summary.recentCandles
                      .slice(-5)
                      .reverse()
                      .map((candle) => (
                        <div
                          key={candle.time}
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        >
                          <Text type="secondary" style={{ fontSize: '0.85rem' }}>
                            {candle.time}
                          </Text>
                          <Tag color={candle.changePercent >= 0 ? 'green' : 'red'}>
                            {candle.changePercent >= 0 ? '+' : ''}
                            {candle.changePercent.toFixed(2)}%
                          </Tag>
                        </div>
                      ))}
                  </Space>
                </Col>
              </Row>
            ) : null}
          </Card>
        </Space>
      </Content>
    </Layout>
  );
};

export default HomePage;
