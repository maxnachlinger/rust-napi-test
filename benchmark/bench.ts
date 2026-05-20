import { Bench } from 'tinybench'

import { fibonacciNative } from '../index.js'
import { fibonacciJS } from './fibonacci.js'

const b = new Bench()

b.add('Native Fib 100', () => {
  fibonacciNative(100)
})

b.add('JavaScript Fib 100', () => {
  fibonacciJS(100)
})

b.add('Native Fib 200', () => {
  fibonacciNative(200)
})

b.add('JavaScript Fib 200', () => {
  fibonacciJS(200)
})

await b.run()

console.table(b.table())
