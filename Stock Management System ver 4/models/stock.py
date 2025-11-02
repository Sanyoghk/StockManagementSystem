import yfinance as yf


class Stock:
    def __init__(self, symbol, quantity, price_at_purchase=None):
        self.symbol = symbol.upper()
        self.quantity = quantity
        self.price = 0.0
        self.price_at_purchase = price_at_purchase or 0.0

    def update_price(self):
        ticker = yf.Ticker(self.symbol)
        data = ticker.history(period="1d", interval="1m")
        if not data.empty:
            self.price = data['Close'].iloc[-1]
        else:
            self.price = 0.0

    def __str__(self):
        return f"{self.symbol}: {self.quantity} x ${self.price:.2f} = ${self.value():.2f}"

    def to_dict(self):
        return {
            "symbol": self.symbol,
            "quantity": self.quantity,
            "price_at_purchase": self.price_at_purchase
        }

    @classmethod
    def from_dict(cls, data):
        return cls(data["symbol"], data["quantity"], data["price_at_purchase"])

    def value(self):
        return self.quantity * self.price

    def profit_loss(self):
        return (self.price - self.price_at_purchase) * self.quantity




# def get_stock_price(symbol):
#     stock = yf.Ticker(symbol)
#     data = stock.history(period="1d", interval="1m")  # 1-minute resolution
#     latest_price = data['Close'].iloc[-1]
#     print(data)
#     return latest_price
#
# get_stock_price("AAPL")



