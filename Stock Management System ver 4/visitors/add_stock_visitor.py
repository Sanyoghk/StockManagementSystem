from interfaces.visitor import Visitor
from models.stock import Stock


class Add_stock_visitor(Visitor):
    def __init__(self, symbol, quantity, market):
        self.symbol = symbol
        self.quantity = quantity
        self.market = market

    def visit(self, portfolio):
        current_price = self.market.get_price(self.symbol)
        if current_price is None:
            print(f"Cannot get price for {self.symbol}. Purchase aborted.")
            return
        for stock in portfolio.stocks:
            if stock.symbol == self.symbol:
                # Averaging of stock purchase cost
                old_price = float(stock.price_at_purchase)
                old_quantity = int(stock.quantity)
                new_price = float(current_price)
                new_quantity = int(self.quantity)

                total_quantity = old_quantity + new_quantity
                total_cost = (old_price * old_quantity) + (new_price * new_quantity)

                stock.price_at_purchase = total_cost / total_quantity
                stock.quantity = total_quantity
                return
        new_stock = Stock(self.symbol, self.quantity, price_at_purchase=current_price)
        new_stock.price = current_price
        portfolio.stocks.append(new_stock)