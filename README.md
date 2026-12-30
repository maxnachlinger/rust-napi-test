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
v26.15.1
```

|      name      |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|----------------|:---------:|----------:|----------:|:--------:|----------:|
|  JS Fib 10     |    🥇     |      28M  |     28ns  |  ±0.01%  |      36M  |
|  N-API Fib 10  |   -45%    |      15M  |     73ns  |  ±0.02%  |      14M  |

|      name      |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 50  |    🥇     |      12M  |     85ns  |  ±0.01%  |      12M  |
|  JS Fib 50     |   -22%    |       9M  |    117ns  |  ±0.01%  |       9M  |

|      name       |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|-----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 100  |    🥇     |      11M  |     98ns  |  ±0.01%  |      10M  |
|  JS Fib 100     |   -50%    |       5M  |    189ns  |  ±0.01%  |       5M  |

|      name       |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|-----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 200  |    🥇     |       8M  |    136ns  |  ±0.01%  |       7M  |
|  JS Fib 200     |   -62%    |       3M  |    355ns  |  ±0.01%  |       3M  |