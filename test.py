from fibanacci import fibonacci

def test_fibonacci_zero():
    assert fibonacci(0) == []


def test_fibonacci_one():
    assert fibonacci(1) == [0]


def test_fibonacci_two():
    assert fibonacci(2) == [0, 1]


def test_fibonacci_five():
    assert fibonacci(5) == [0, 1, 1, 2, 3]


def test_fibonacci_ten():
    assert fibonacci(10) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]


def test_fibonacci_negative():
    assert fibonacci(-5) == []


def test_fibonacci_three():
    assert fibonacci(3) == [0, 1, 1]


def test_fibonacci_large():
    result = fibonacci(15)
    assert len(result) == 15
    assert result[0] == 0
    assert result[1] == 1
    assert result[-1] == 377