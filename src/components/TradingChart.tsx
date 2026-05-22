import { useEffect, useRef } from 'react';

interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

interface ChartProps {
  data: Candle[];
}

export function TradingChart({ data }: ChartProps) {
  const container = useRef<HTMLDivElement>(null);
  const chart = useRef<any>(null);
  const candleSeries = useRef<any>(null);

  useEffect(() => {
    if (!container.current) return;

    const LC = (window as any).LightweightCharts;
    if (!LC) {
      console.log('Chart library not loaded');
      return;
    }

    const { createChart } = LC;

    chart.current = createChart(container.current, {
      width: container.current.clientWidth,
      height: 500,
      layout: {
        background: { color: '#0a0e14' },
        textColor: '#d1d4dc',
      },
      grid: {
        vertLines: { color: '#1a1e27' },
        horzLines: { color: '#1a1e27' },
      },
    });

    candleSeries.current = chart.current.addCandlestickSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderUpColor: '#26a69a',
      borderDownColor: '#ef5350',
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });

    const handleResize = () => {
      if (container.current && chart.current) {
        chart.current.applyOptions({
          width: container.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (chart.current) {
        chart.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (candleSeries.current && data.length > 0) {
      candleSeries.current.setData(data);
      chart.current?.timeScale().fitContent();
    }
  }, [data]);

  return <div ref={container} />;
}
