from interfaces.acceptor import Acceptor


class Pinned_stocks(Acceptor):
    def __init__(self):
        self.pinned = []

    # def pin(self, symbol):
    #     symbol = symbol.upper()
    #     if symbol not in self.pinned:
    #         self.pinned.append(symbol)

    # def unpin(self, symbol):
    #     symbol = symbol.upper()
    #     if symbol in self.pinned:
    #         self.pinned.remove(symbol)

    def accept(self, visitor):
        visitor.visit(self)

    def to_dict(self):
        return self.pinned

    @classmethod
    def from_dict(cls, data):
        ps = cls()
        ps.pinned = list(data)
        return ps