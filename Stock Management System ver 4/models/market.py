from interfaces.visitor import Visitor


class stock_market:
    def __init__(self):
        self.top_50_symbols = [
            "AAPL", "MSFT", "GOOGL", "AMZN", "META", "TSLA", "NVDA", "JPM", "V", "UNH",
            "HD", "PG", "MA", "DIS", "ADBE", "NFLX", "PFE", "INTC", "KO", "PEP",
            "CSCO", "T", "WMT", "BA", "CRM", "ORCL", "ABT", "COST", "CVX", "NKE",
            "IBM", "QCOM", "MRK", "LLY", "TXN", "MCD", "MDT", "WFC", "UPS", "AMGN",
            "GS", "AXP", "BMY", "GE", "DHR", "CAT", "HON", "LMT", "NEE", "SPGI"
        ]
        self.prices = {}  # symbol -> price

    def update_prices(self):
        import yfinance as yf
        print("Updating prices for top 50 stocks...")
        tickers = yf.Tickers(" ".join(self.top_50_symbols))
        for symbol in self.top_50_symbols:
            try:
                data = tickers.tickers[symbol].history(period="1d", interval="1m")
                if not data.empty:
                    self.prices[symbol] = round(data["Close"].iloc[-1], 2)
                else:
                    self.prices[symbol] = None
            except Exception as e:
                print(f"Error updating {symbol}: {e}")
                self.prices[symbol] = None

    def get_price(self, symbol):
        return self.prices.get(symbol.upper(), None)

    def display(self):
        print("\nTop 50 Stock Prices:")
        for symbol in self.top_50_symbols:
            price = self.prices.get(symbol, "N/A")
            print(f"{symbol}: ${price}")