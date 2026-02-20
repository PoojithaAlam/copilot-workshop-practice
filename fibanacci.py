#Write the code for the Fibonacci sequence in Python.


def fibonacci(n):
    """
    Generate a Fibonacci sequence of length n.
    The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones,
    typically starting with 0 and 1.
    Args:
        n (int): The length of the Fibonacci sequence to generate.
                - If n <= 0, returns an empty list.
                - If n == 1, returns [0].
                - If n == 2, returns [0, 1].
                - If n > 2, returns a sequence of n Fibonacci numbers.
    Returns:
        list: A list containing the first n numbers in the Fibonacci sequence.
    Example:
        >>> fibonacci(5)
        Generated Fibonacci sequence: [0, 1, 1, 2, 3]
        Length of sequence: 5
        [0, 1, 1, 2, 3]
        >>> fibonacci(1)
        [0]
        >>> fibonacci(0)
        []
    """


    
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    elif n == 2:
        return [0, 1]
    
    sequence = [0, 1]
    for i in range(2, n):
        next_value = sequence[i-1] + sequence[i-2]
        sequence.append(next_value)
    
    print(f"Generated Fibonacci sequence: {sequence}")
    print(f"Length of sequence: {len(sequence)}")
    return sequence

# Call the function to print results
if __name__ == "__main__":
    result = fibonacci(10)
    print(f"Result for n=0: {result}")