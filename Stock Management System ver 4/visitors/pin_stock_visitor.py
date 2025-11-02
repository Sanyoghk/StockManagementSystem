from interfaces.visitor import Visitor


class Pin_stock_visitor(Visitor):
    def __init__(self, symbol):
        self.symbol = symbol.upper()

    def visit(self, pinned_stocks):
        symbol = self.symbol.upper()
        if symbol not in pinned_stocks.pinned:
            pinned_stocks.pinned.append(symbol)

class Unpin_stock_visitor(Visitor):
    def __init__(self, symbol):
        self.symbol = symbol.upper()

    def visit(self, pinned_stocks):
        symbol = self.symbol.upper()
        if symbol in pinned_stocks.pinned:
            pinned_stocks.pinned.remove(symbol)