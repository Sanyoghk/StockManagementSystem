from abc import ABC, abstractmethod

class Acceptor(ABC):
    @abstractmethod
    def accept(self, visitor):
        pass