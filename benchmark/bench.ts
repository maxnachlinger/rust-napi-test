import { Bench } from 'tinybench'
import { tinybenchPrinter } from "@monstermann/tinybench-pretty-printer";

import { fibonacciNative } from '../index.js'
import { fibonacciJS } from './fibonacci.js'

let b = new Bench();

b.add('N-API Fib 10', () => {
  fibonacciNative(10)
});

b.add('JS Fib 10', () => {
  fibonacciJS(10)
});

await b.run();

console.log(tinybenchPrinter.toMarkdown(b));
console.log();

b = new Bench();

b.add('N-API Fib 50', () => {
  fibonacciNative(50)
});

b.add('JS Fib 50', () => {
  fibonacciJS(50)
});

await b.run();

console.log(tinybenchPrinter.toMarkdown(b));
console.log();

b = new Bench();

b.add('N-API Fib 100', () => {
  fibonacciNative(100)
});

b.add('JS Fib 100', () => {
  fibonacciJS(100)
});

await b.run();

console.log(tinybenchPrinter.toMarkdown(b));
console.log();

b = new Bench();

b.add('N-API Fib 200', () => {
  fibonacciNative(200)
});

b.add('JS Fib 200', () => {
  fibonacciJS(200)
});

await b.run();

console.log(tinybenchPrinter.toMarkdown(b));
console.log();
