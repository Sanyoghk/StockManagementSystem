from interfaces.visitor import Visitor
from models.market import stock_market
from models.pinned_stocks import Pinned_stocks
import matplotlib.pyplot as plt
import yfinance as yf
from datetime import datetime


class Display_pinned_stocks(Visitor):
    def __init__(self, market: stock_market, owner: str):
        self.market = market
        self.owner = owner

    def visit(self, pinned_stocks: Pinned_stocks):
        print(f"\n--- Watch list of {self.owner} ---")
        print("Pinned Stocks (Watchlist):")
        if not pinned_stocks.pinned:
            print("No stocks pinned.")
            return
        for symbol in pinned_stocks.pinned:
            price = self.market.get_price(symbol)
            if price is not None:
                print(f"{symbol}: ${price}")
                self.plot_stock_chart(symbol)
            else:
                print(f"{symbol}: price unavailable")

    def plot_stock_chart(self, symbol):
        print(f"Plotting chart for {symbol}...")
        stock = yf.Ticker(symbol)
        data = stock.history(period="1y", interval="1h")

        if data.empty:
            print(f"⚠️ No data available for {symbol}")
            return

        plt.figure(figsize=(10, 4))
        plt.plot(data.index, data["Close"], label=symbol)
        plt.title(f"{symbol} - Last 1 Year")
        plt.xlabel("Time")
        plt.ylabel("Price ($)")
        plt.grid(True)
        plt.legend()
        plt.tight_layout()
        plt.show()