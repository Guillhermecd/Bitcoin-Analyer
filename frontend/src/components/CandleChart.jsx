import React, { useEffect, useRef, useState } from 'react';
import { Card, Segmented, Space } from 'antd';
import { LineChartOutlined } from '@ant-design/icons';
import { createChart, CandlestickSeries, ColorType, CrosshairMode } from 'lightweight-charts';
import { CHART_RANGE_OPTIONS } from '../constants/fibonacci';

const CHART_HEIGHT = 360;

/** Converte os candles do backend (timestamp em ms) para o formato OHLC esperado pela lightweight-charts. */
const toCandlestickData = (priceHistory, range) =>
  priceHistory.slice(-range).map((candle) => ({
    time: Math.floor(candle.timestamp / 1000),
    open: candle.open,
    high: candle.high,
    low: candle.low,
    close: candle.close
  }));

/** Gráfico de candlestick (estilo TradingView, via lightweight-charts) dos candles de 4h. */
const CandleChart = ({ priceHistory }) => {
  const containerRef = useRef(null);
  const seriesRef = useRef(null);
  const [chartRange, setChartRange] = useState(100);

  // Cria o chart e a série de candles uma única vez.
  useEffect(() => {
    const chart = createChart(containerRef.current, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: '#0f172a' },
        textColor: '#cbd5e1'
      },
      grid: {
        vertLines: { color: '#1e293b' },
        horzLines: { color: '#1e293b' }
      },
      crosshair: { mode: CrosshairMode.Normal },
      timeScale: { borderColor: '#475569', timeVisible: true, secondsVisible: false },
      rightPriceScale: { borderColor: '#475569' }
    });

    seriesRef.current = chart.addSeries(CandlestickSeries, {
      upColor: '#10b981',
      downColor: '#ef4444',
      borderUpColor: '#10b981',
      borderDownColor: '#ef4444',
      wickUpColor: '#10b981',
      wickDownColor: '#ef4444'
    });

    return () => {
      chart.remove();
      seriesRef.current = null;
    };
  }, []);

  // Atualiza os dados exibidos quando o histórico ou o período selecionado mudam.
  useEffect(() => {
    if (!seriesRef.current || priceHistory.length === 0) return;
    seriesRef.current.setData(toCandlestickData(priceHistory, chartRange));
  }, [priceHistory, chartRange]);

  return (
    <Card
      title={
        <Space>
          <LineChartOutlined />
          <span>Visualização dos Últimos {chartRange} Candles (4H)</span>
        </Space>
      }
      extra={<Segmented value={chartRange} onChange={setChartRange} options={CHART_RANGE_OPTIONS} />}
    >
      <div ref={containerRef} style={{ width: '100%', height: CHART_HEIGHT }} />
    </Card>
  );
};

export default CandleChart;
