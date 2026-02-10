class BaseAgent:
    name: str
    weight: float

    def analyze(self, data):
        raise NotImplementedError
