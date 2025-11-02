from interfaces.visitor import Visitor


class Display_portfolio(Visitor):
    def __init__(self, owner: str):
        self.owner = owner

    def visit(self, portfolio):
        print(f"\n--- Portfolio of {self.owner} ---")
        print("Portfolio Contents:")
        portfolio.update_all_prices()
        for stock in portfolio.stocks:
            print(f"{stock.symbol}: {stock.quantity} x ${stock.price:.2f} = ${stock.value():.2f}")
        print(f"Total value: ${portfolio.total_value():.2f}")