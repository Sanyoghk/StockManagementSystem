from interfaces.visitor import Visitor


class Total_profit_loss_visitor(Visitor):
    def __init__(self, market, owner_name):
        self.market = market
        self.owner_name = owner_name

    def visit(self, portfolio):
        total_profit = 0
        for stock in portfolio.stocks:
            stock.price = self.market.get_price(stock.symbol) or 0
            total_profit += stock.profit_loss()
        print(f"\n--- Total Profit/Loss for {self.owner_name}: ${total_profit:.2f} ---")
