import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout, Card, Form, Input, Button, Typography, Alert, Space } from 'antd';
import { UserOutlined, LockOutlined, UserAddOutlined } from '@ant-design/icons';

import { login as loginRequest } from '../services/authApi';
import { useAuth } from '../context/AuthContext';

const { Title, Text } = Typography;

/** Tela de login: autentica com email/senha e redireciona para /home. */
const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFinish = async (values) => {
    setError(null);
    setLoading(true);
    try {
      const { token, user } = await loginRequest(values);
      login(token, user);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.error || 'Não foi possível entrar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <Card style={{ width: 400, borderLeft: '4px solid #10b981' }}>
        <Space orientation="vertical" size={4} align="center" style={{ width: '100%', marginBottom: 24, display: 'flex' }}>
          <Title level={3} style={{ margin: 0 }}>📊 Bitcoin Fibonacci Analyzer</Title>
          <Text type="secondary">Entre com sua conta para continuar</Text>
        </Space>

        {error && <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />}

        <Form layout="vertical" onFinish={handleFinish} disabled={loading}>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Informe seu email' },
              { type: 'email', message: 'Email inválido' }
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="seu@email.com" autoComplete="email" />
          </Form.Item>

          <Form.Item name="password" label="Senha" rules={[{ required: true, message: 'Informe sua senha' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="••••••••" autoComplete="current-password" />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0 }}>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Entrar
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link to="/register">
            <Space size={6}>
              <UserAddOutlined />
              <Text>Criar conta</Text>
            </Space>
          </Link>
        </div>
      </Card>
    </Layout>
  );
};

export default LoginPage;
