from models.portfolio import Portfolio
from models.pinned_stocks import Pinned_stocks
from visitors.add_stock_visitor import Add_stock_visitor
from visitors.display_pinned_stocks_visitor import Display_pinned_stocks
from visitors.display_portfolio_visitor import Display_portfolio
from visitors.pin_stock_visitor import Pin_stock_visitor, Unpin_stock_visitor
from visitors.total_profit_loss_visitor import Total_profit_loss_visitor


class User:
    def __init__(self, username):
        self.username = username
        self.portfolio = Portfolio()
        self.Pinned_stocks = Pinned_stocks()

    def add_stock(self, symbol, quantity, market):
        visitor = Add_stock_visitor(symbol, quantity, market)
        self.portfolio.accept(visitor)

    def pin_stock(self, symbol):
        visitor = Pin_stock_visitor(symbol)
        self.Pinned_stocks.accept(visitor)

    def unpin_stock(self, symbol):
        visitor = Unpin_stock_visitor(symbol)
        self.Pinned_stocks.accept(visitor)

    # def show_portfolio(self):
    #     print(f"\n--- Portfolio of {self.username} ---")
    #     self.portfolio.update_all_prices()
    #     self.portfolio.summary()

    def show_watchlist(self, market):
        visitor = Display_pinned_stocks(market, self.username)
        self.Pinned_stocks.accept(visitor)

    def show_portfolio(self):
        visitor = Display_portfolio(self.username)
        self.portfolio.accept(visitor)

    def count(self, market):
        visior = Total_profit_loss_visitor(market, self.username)
        self.portfolio.accept(visior)

    def display(self, market):
        self.show_watchlist(market)
        self.show_portfolio()
        self.count(market)

    def to_dict(self):
        return {
            "username": self.username,
            "portfolio": self.portfolio.to_dict(),
            "pinned": self.Pinned_stocks.to_dict()
        }

    @classmethod
    def from_dict(cls, data):
        user = cls(data["username"])
        user.portfolio = Portfolio.from_dict(data["portfolio"])
        user.Pinned_stocks = Pinned_stocks.from_dict(data["pinned"])
        return user