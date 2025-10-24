export function fibonacci(quantity) {
    // [1] = 1
    // [2] = 1
    // [n] = [n-1] + [n-2]
    // if quantity = 8 then 1, 1, 2, 3, 5, 8, 13, 21
    // Homework: create iterable fibonacci sequence (object)
    if (!Number.isInteger(quantity) || quantity <= 0) {
        return 'The function supports only positive natural numbers';
    }
    let a = 1, b = 1, counter = 0;
    return {
        [Symbol.iterator]() {
            return {
                next() {
                    if (counter >= quantity) {
                        return { done: true };
                    }
                    let value;
                    if (counter === 0 || counter === 1) {
                        value = 1;
                    } else {
                        value = a + b;
                        a = b;
                        b = value;
                    }
                    counter++;
                    return { value, done: false };
                }
            }
        }
    }
}