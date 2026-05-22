import { TrendingUp, Activity, Wifi, WifiOff } from 'lucide-react';
import { TradingChart } from './components/TradingChart';
import { useWebSocket } from './hooks/useWebSocket';

function App() {
  const { candles, price, connected, priceChange } = useWebSocket('btcusdt', '1m');

  const formatPrice = (price: number) => {
    return price.toFixed(2);
  };

  const formatPercentage = (percent: number) => {
    const sign = percent >= 0 ? '+' : '';
    return `${sign}${percent.toFixed(2)}%`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl shadow-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Real-Time Trading Dashboard</h1>
                <p className="text-slate-400 text-sm">Live WebSocket Data from Binance</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700">
              {connected ? (
                <>
                  <Wifi className="w-5 h-5 text-emerald-500" />
                  <span className="text-emerald-500 font-medium">Connected</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-5 h-5 text-red-500" />
                  <span className="text-red-500 font-medium">Disconnected</span>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-blue-400" />
                <span className="text-slate-400 text-sm font-medium">Trading Pair</span>
              </div>
              <p className="text-2xl font-bold text-white">BTC/USDT</p>
              <p className="text-slate-500 text-xs mt-1">1-Minute Timeframe</p>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span className="text-slate-400 text-sm font-medium">Current Price</span>
              </div>
              <p className="text-2xl font-bold text-white">
                ${price > 0 ? formatPrice(price) : '--'}
              </p>
              <p className="text-slate-500 text-xs mt-1">Live Update</p>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-purple-400" />
                <span className="text-slate-400 text-sm font-medium">Price Change</span>
              </div>
              <p
                className={`text-2xl font-bold ${
                  priceChange >= 0 ? 'text-emerald-500' : 'text-red-500'
                }`}
              >
                {priceChange !== 0 ? formatPercentage(priceChange) : '--'}
              </p>
              <p className="text-slate-500 text-xs mt-1">Since Last Update</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-2xl">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-white mb-1">Candlestick Chart</h2>
            <p className="text-slate-400 text-sm">
              Real-time cryptocurrency market data visualization
            </p>
          </div>
          {candles.length > 0 ? (
            <TradingChart data={candles} />
          ) : (
            <div className="flex items-center justify-center h-[500px] bg-slate-900 rounded-lg">
              <div className="text-center">
                <Activity className="w-12 h-12 text-slate-600 mx-auto mb-3 animate-pulse" />
                <p className="text-slate-500 font-medium">Connecting to WebSocket...</p>
                <p className="text-slate-600 text-sm mt-1">Loading market data</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-3">Technical Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-emerald-400 font-semibold mb-2">WebSocket Connection</p>
              <p className="text-slate-300 mb-1">
                <span className="text-slate-500">Protocol:</span> WSS (Secure WebSocket)
              </p>
              <p className="text-slate-300 mb-1">
                <span className="text-slate-500">Endpoint:</span> Binance Stream API
              </p>
              <p className="text-slate-300">
                <span className="text-slate-500">Data Format:</span> JSON
              </p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-blue-400 font-semibold mb-2">Chart Library</p>
              <p className="text-slate-300 mb-1">
                <span className="text-slate-500">Framework:</span> Lightweight Charts (TradingView)
              </p>
              <p className="text-slate-300 mb-1">
                <span className="text-slate-500">Update Frequency:</span> Real-time
              </p>
              <p className="text-slate-300">
                <span className="text-slate-500">Candles Displayed:</span> Last 100
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
