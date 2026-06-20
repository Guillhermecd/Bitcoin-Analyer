# 📊 Bitcoin Fibonacci Analyzer

Aplicação full-stack que analisa Bitcoin em gráficos de 4 horas usando estratégia de **retração Fibonacci** para gerar sinais automáticos de compra e venda.

## 🎯 Funcionalidades

✅ **Análise de Fibonacci em Tempo Real**
- Calcula 7 níveis de retração Fibonacci (0%, 23.6%, 38.2%, 50%, 61.8%, 78.6%, 100%)
- Identifica automaticamente swing highs e swing lows
- Gera sinais de compra/venda baseado na ação do preço

✅ **Intervalo de 4 Horas**
- Ideal para swing trading
- Dados históricos dos últimos 16-17 dias
- Atualização automática a cada 10 minutos

✅ **Interface Visual Intuitiva**
- Dashboard com visualização clara dos sinais
- Gráfico ASCII dos últimos 24 candles
- Informações detalhadas de cada nível Fibonacci

✅ **API Gratuita**
- Utiliza Binance API (sem autenticação necessária)
- Dados confiáveis e em tempo real

## 🏗️ Arquitetura

```
Analiser/
├── backend/
│   ├── server.js          # Express API
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── BitcoinAnalyzer.jsx    # Componente React principal
│       └── BitcoinAnalyzer.css    # Estilos
└── README.md
```

### Backend (Node.js + Express)

**Endpoints:**
- `GET /api/analysis` - Análise completa de Fibonacci para BTC/USDT em 4h

**Response:**
```json
{
  "success": true,
  "currentPrice": 68500.50,
  "fibonacci": {
    "level_0": 69000,
    "level_236": 68450,
    "level_382": 68300,
    "level_500": 68100,
    "level_618": 67900,
    "level_786": 67700,
    "level_100": 67000
  },
  "signal": {
    "type": "BUY",
    "strength": "strong",
    "level": "Nível 0.786",
    "reason": "Rejeição de suporte em 78.6% - Sinal de compra FORTE",
    "price": 67750,
    "target": 67900,
    "stopLoss": 66800
  },
  "priceHistory": [...],
  "swingAnalysis": {...}
}
```

### Frontend (React + Tailwind CSS)

Componente React que:
- Busca dados da API a cada 10 minutos
- Exibe sinal principal com força e descrição
- Mostra todos os níveis Fibonacci
- Renderiza gráfico dos últimos 24 candles
- Apresenta análise de swing

## 🚀 Como Usar

### 1️⃣ **Setup do Backend**

```bash
# Entrar no diretório do backend
cd backend

# Instalar dependências
npm install

# Iniciar servidor
npm start
# Servidor rodará em http://localhost:5000
```

### 2️⃣ **Setup do Frontend (React + Vite)**

```bash
# Entrar no diretório do frontend
cd frontend

# Instalar dependências
npm install

# Iniciar o app
npm run dev
# Abra http://localhost:5173 (ou a porta que aparecer)
```

### 3️⃣ **Testar a API Diretamente**

```bash
# No terminal, faça um request GET
curl http://localhost:5000/api/analysis

# Ou abra no navegador
http://localhost:5000/api/analysis
```

## 📈 Como Funciona a Estratégia Fibonacci

### 1. **Encontrar Swing High e Low**
```
O algoritmo identifica os pontos mais altos e mais baixos 
dos últimos 20 candles para estabelecer a base de cálculo.
```

### 2. **Calcular Níveis de Retração**
```
Diferença = Swing High - Swing Low

Nível 0.0% = Swing High (Resistência máxima)
Nível 23.6% = Swing High - (Diferença × 0.236)
Nível 38.2% = Swing High - (Diferença × 0.382)
Nível 50.0% = Swing High - (Diferença × 0.500)
Nível 61.8% = Swing High - (Diferença × 0.618) ⭐ Nível mais importante
Nível 78.6% = Swing High - (Diferença × 0.786) ⭐ Suporte muito forte
Nível 100% = Swing Low (Suporte máximo)
```

### 3. **Gerar Sinais**

**SINAL DE COMPRA (BUY):**
- Preço rejeita suporte no nível 78.6% e fecha acima
- Preço rejeita suporte no nível 61.8% e fecha acima
- **Ação:** Comprar com target no próximo nível Fibonacci

**SINAL DE VENDA (SELL):**
- Preço rejeita resistência no nível 23.6% e fecha abaixo
- Preço rejeita resistência no nível 38.2% e fecha abaixo
- **Ação:** Vender ou fazer shorting

**Tolerância:** ±0.5% do valor do nível

## 💡 Exemplo Prático

```
Preço BTC = $68.000
Swing High = $69.000
Swing Low = $67.000
Diferença = $1.000

Níveis Fibonacci:
- 0% (Resistência) = $69.000
- 23.6% = $68.764
- 38.2% = $68.618
- 50.0% = $68.500
- 61.8% = $68.382 ⭐
- 78.6% = $68.214 ⭐
- 100% (Suporte) = $67.000

Se o preço cair para $68.214 e depois subir,
é um SINAL DE COMPRA FORTE (rejeição no 78.6%)
```

## 🔧 Personalizações

### Ajustar Tolerância de Sinal
No `server.js`, linha ~120:
```javascript
const tolerance = 0.005; // Mudar de 0.5% para outro valor
```

### Mudar Intervalo de Tempo
No `server.js`, linha ~157:
```javascript
interval: '4h' // Alterar para '1h', '1d', etc.
```

### Mudar o Período de Lookback
No `server.js`, linha ~45:
```javascript
const recentCandles = candles.slice(-lookback); // Mudar lookback = 20
```

## 📊 Dados da Binance

A aplicação usa a API pública da Binance (sem chave necessária):
- **URL:** `https://api.binance.com/api/v3/klines`
- **Pares:** BTCUSDT (BTC em USDT)
- **Intervalos:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, etc.
- **Limite:** 100 candles por request

## 🚨 Aviso Importante

⚠️ **Disclaimer:**
- Essa ferramenta é para **análise educacional apenas**
- NÃO é um financial advisor
- Sempre faça sua própria análise
- Gerenciamento de risco é essencial
- Nunca invista mais do que pode perder

## 🔄 Fluxo de Atualização

```
React Component (a cada 10 min)
         ↓
  Faz GET /api/analysis
         ↓
  Express API
         ↓
  Busca dados Binance
         ↓
  Calcula Fibonacci
         ↓
  Gera Sinal
         ↓
  Retorna JSON
         ↓
  React atualiza UI
```

## 📱 Responsividade

A aplicação é totalmente responsiva:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (< 768px)

## 🐛 Troubleshooting

### Erro: "Cannot GET /api/analysis"
```
Certifique-se de que o backend está rodando:
npm start (no diretório backend)
```

### Erro: CORS
```
O backend já inclui CORS configurado.
Se tiver problema, verifique:
- Backend rodando em http://localhost:5000
- Frontend tentando acessar esse URL
```

### API Binance indisponível
```
A API pode ter rate limit. Aguarde alguns minutos e tente novamente.
Ou mude para outro exchange (CoinGecko, etc.)
```

## 🎓 Próximos Passos

1. **Adicionar análise de múltiplos timeframes**
2. **Implementar histórico de sinais**
3. **Alertas por email/SMS**
4. **Backtesting da estratégia**
5. **Integração com trading bots**
6. **Suporte a mais criptomoedas**
7. **Gráficos interativos com Chart.js ou TradingView Lightweight**

## 📚 Recursos Aprendido

- ✅ Express.js API
- ✅ Cálculos de Fibonacci
- ✅ Análise técnica
- ✅ React Hooks (useState, useEffect)
- ✅ Integração com APIs externas
- ✅ CSS Grid e Flexbox
- ✅ Tratamento de erros

## 📄 Licença

MIT - Use livremente!

## 📞 Contato

Dúvidas? Precisa de ajuda? Entre em contato!

---

**Happy Trading! 📈🚀**
