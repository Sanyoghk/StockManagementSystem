from interfaces.visitor import Visitor
from models.stock import Stock
from interfaces.acceptor import Acceptor
from typing import List


class Portfolio(Acceptor):
    def __init__(self):
        self.stocks = []

    def accept(self, visitor: Visitor):
        visitor.visit(self)

    def update_all_prices(self):
        for stock in self.stocks:
            stock.update_price()

    def total_value(self):
        return sum(stock.value() for stock in self.stocks)

    def to_dict(self):
        return [stock.to_dict() for stock in self.stocks]

    @classmethod
    def from_dict(cls, data):
        portfolio = cls()
        portfolio.stocks = [Stock.from_dict(s) for s in data]
        return portfolio
