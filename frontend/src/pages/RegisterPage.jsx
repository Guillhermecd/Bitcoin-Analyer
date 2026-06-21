import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout, Card, Form, Input, Button, Typography, Alert, Space } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';

import { register as registerRequest } from '../services/authApi';
import { useAuth } from '../context/AuthContext';

const { Title, Text } = Typography;

/** Tela de cadastro: cria a conta (nome, email, senha) e já autentica o usuário. */
const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFinish = async (values) => {
    setError(null);
    setLoading(true);
    try {
      const { token, user } = await registerRequest(values);
      login(token, user);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.error || 'Não foi possível criar a conta. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <Card style={{ width: 400, borderLeft: '4px solid #10b981' }}>
        <Space orientation="vertical" size={4} align="center" style={{ width: '100%', marginBottom: 24, display: 'flex' }}>
          <Title level={3} style={{ margin: 0 }}>📊 Criar conta</Title>
          <Text type="secondary">Cadastre-se para acessar a plataforma</Text>
        </Space>

        {error && <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />}

        <Form layout="vertical" onFinish={handleFinish} disabled={loading}>
          <Form.Item name="name" label="Nome" rules={[{ required: true, message: 'Informe seu nome' }]}>
            <Input prefix={<UserOutlined />} placeholder="Seu nome" autoComplete="name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Informe seu email' },
              { type: 'email', message: 'Email inválido' }
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="seu@email.com" autoComplete="email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Senha"
            rules={[
              { required: true, message: 'Informe uma senha' },
              { min: 6, message: 'A senha deve ter ao menos 6 caracteres' }
            ]}
            hasFeedback
          >
            <Input.Password prefix={<LockOutlined />} placeholder="••••••••" autoComplete="new-password" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirmar senha"
            dependencies={['password']}
            hasFeedback
            rules={[
              { required: true, message: 'Confirme sua senha' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('As senhas não coincidem'));
                }
              })
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="••••••••" autoComplete="new-password" />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0 }}>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Criar conta
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link to="/login">
            <Space size={6}>
              <LoginOutlined />
              <Text>Já tenho conta, entrar</Text>
            </Space>
          </Link>
        </div>
      </Card>
    </Layout>
  );
};

export default RegisterPage;
