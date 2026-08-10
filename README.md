# rust-napi-test

## Getting started

```shell
pnpm i
pnpm build
```

## Run benchmarks

```shell
pnpm bench
```

## Benchmark results on my machine

```shell
node -v
v24.19.0
```

|      name      |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|----------------|:---------:|----------:|----------:|:--------:|----------:|
|  JS Fib 10     |    🥇     |      41M  |     18ns  |  ±0.01%  |      54M  |
|  N-API Fib 10  |   -42%    |      24M  |     40ns  |  ±0.00%  |      25M  |

|      name      |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 50  |    🥇     |      21M  |     54ns  |  ±0.01%  |      18M  |
|  JS Fib 50     |    -9%    |      19M  |     58ns  |  ±0.01%  |      17M  |

|      name       |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|-----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 100  |    🥇     |      18M  |     64ns  |  ±0.02%  |      16M  |
|  JS Fib 100     |   -47%    |       9M  |    111ns  |  ±0.01%  |       9M  |

|      name       |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|-----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 200  |    🥇     |      11M  |     98ns  |  ±0.01%  |      10M  |
|  JS Fib 200     |   -58%    |       5M  |    221ns  |  ±0.01%  |       5M  |
