import React, { useEffect, useRef, useState } from 'react';
import { Card, Segmented, Space, Spin, Badge } from 'antd';
import { LineChartOutlined } from '@ant-design/icons';
import { createChart, CandlestickSeries, ColorType, CrosshairMode } from 'lightweight-charts';
import { CHART_RANGE_OPTIONS, TIMEFRAME_OPTIONS } from '../constants/fibonacci';
import { useLiveCandles } from '../hooks/useLiveCandles';

const CHART_HEIGHT = 360;

/**
 * Gráfico de candlestick (estilo TradingView, via lightweight-charts) com dados ao
 * vivo da Binance: a vela atual é atualizada em tempo real via WebSocket, com
 * seletores de timeframe e de quantidade de velas no histórico.
 */
const CandleChart = () => {
  const containerRef = useRef(null);
  const seriesRef = useRef(null);
  const [timeframe, setTimeframe] = useState('5m');
  const [chartRange, setChartRange] = useState(500);

  const { candles, liveCandle, loading, connected } = useLiveCandles(timeframe, chartRange);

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

  // Semeia o histórico sempre que o timeframe/quantidade selecionados mudam.
  useEffect(() => {
    if (!seriesRef.current || candles.length === 0) return;
    seriesRef.current.setData(candles);
  }, [candles]);

  // Atualiza a vela em formação em tempo real, conforme chega do WebSocket.
  useEffect(() => {
    if (!seriesRef.current || !liveCandle || candles.length === 0) return;
    seriesRef.current.update(liveCandle);
  }, [liveCandle, candles]);

  return (
    <Card
      title={
        <Space wrap>
          <LineChartOutlined />
          <span>
            Visualização — {chartRange} Velas ({timeframe})
          </span>
          <Badge status={connected ? 'success' : 'error'} text={connected ? 'Ao vivo' : 'Reconectando...'} />
        </Space>
      }
      extra={
        <Space wrap>
          <Segmented value={timeframe} onChange={setTimeframe} options={TIMEFRAME_OPTIONS} />
          <Segmented value={chartRange} onChange={setChartRange} options={CHART_RANGE_OPTIONS} />
        </Space>
      }
    >
      <Spin spinning={loading && candles.length === 0} size="large">
        <div ref={containerRef} style={{ width: '100%', height: CHART_HEIGHT }} />
      </Spin>
    </Card>
  );
};

export default CandleChart;
