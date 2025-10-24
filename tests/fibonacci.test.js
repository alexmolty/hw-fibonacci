import {fibonacci} from "../model/fibonacci.js";
// test run: node --experimental-vm-modules node_modules/jest/bin/jest.js
describe('Fibonacci Test', () => {
    test('fibonacci test passed', () => {
        expect([...fibonacci(8)]).toEqual([1, 1, 2, 3, 5, 8, 13, 21]);
        expect([...fibonacci(5)]).toEqual([1, 1, 2, 3, 5]);
        expect([...fibonacci(6)]).toEqual([1, 1, 2, 3, 5, 8]);
        expect([...fibonacci(10)]).toEqual([1, 1, 2, 3, 5, 8, 13, 21, 34, 55]);
        expect([...fibonacci(12)]).toEqual([1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]);
    });
    test('for of', () => {
        let res = []
        for (const num of fibonacci(5)) {
            res.push(num)
        }
        expect(res).toEqual([1, 1, 2, 3, 5])
    });
    test('Array.from', () => {
        const arr = Array.from(fibonacci(6));
        expect(arr).toEqual([1, 1, 2, 3, 5, 8]);
    });
    test('wrong input', () => {
        expect(fibonacci(-1)).toEqual('The function supports only positive natural numbers');
        expect(fibonacci('asdasd')).toEqual('The function supports only positive natural numbers');
        expect(fibonacci(0)).toEqual('The function supports only positive natural numbers');
        expect(fibonacci(2.5)).toEqual('The function supports only positive natural numbers');
    })
    test('fibonacci test not passed', () => {
        expect([...fibonacci(8)]).not.toEqual(null);
        expect([...fibonacci(5)]).not.toEqual([1, 1, 2, 3, 5, 8]);
        expect(fibonacci(5)).not.toEqual([1, 1, 2, 3, 5]);
    })
})

