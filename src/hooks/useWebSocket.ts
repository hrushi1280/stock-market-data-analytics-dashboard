import { useEffect, useRef, useState } from 'react';

interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export function useWebSocket(symbol: string = 'btcusdt', interval: string = '1m') {
  const [candles, setCandles] = useState<Candle[]>([]);
  const [price, setPrice] = useState<number>(0);
  const [connected, setConnected] = useState(false);
  const [priceChange, setPriceChange] = useState<number>(0);
  const ws = useRef<WebSocket | null>(null);
  const lastPrice = useRef<number>(0);

  useEffect(() => {
    const connectWebSocket = () => {
      try {
        const url = `wss://stream.binance.com:9443/ws/${symbol}@kline_${interval}`;
        ws.current = new WebSocket(url);

        ws.current.onopen = () => {
          console.log('Connected!');
          setConnected(true);
        };

        ws.current.onmessage = (event) => {
          const data = JSON.parse(event.data);
          const k = data.k;

          const newCandle: Candle = {
            time: Math.floor(k.t / 1000),
            open: parseFloat(k.o),
            high: parseFloat(k.h),
            low: parseFloat(k.l),
            close: parseFloat(k.c),
          };

          setPrice(newCandle.close);

          if (lastPrice.current > 0) {
            const change = ((newCandle.close - lastPrice.current) / lastPrice.current) * 100;
            setPriceChange(change);
          }

          lastPrice.current = newCandle.close;

          setCandles((old) => {
            const exists = old.find((c) => c.time === newCandle.time);
            if (exists) {
              return old.map((c) => (c.time === newCandle.time ? newCandle : c));
            }
            const updated = [...old, newCandle];
            return updated.slice(-50);
          });
        };

        ws.current.onerror = () => {
          console.log('WebSocket error');
          setConnected(false);
        };

        ws.current.onclose = () => {
          console.log('Disconnected, retrying...');
          setConnected(false);
          setTimeout(connectWebSocket, 3000);
        };
      } catch (error) {
        console.log('Connection failed:', error);
        setTimeout(connectWebSocket, 3000);
      }
    };

    connectWebSocket();

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [symbol, interval]);

  return {
    candles,
    price,
    connected,
    priceChange,
  };
}
