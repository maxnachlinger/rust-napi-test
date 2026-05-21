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
v26.1.0
```

|      name      |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|----------------|:---------:|----------:|----------:|:--------:|----------:|
|  JS Fib 10     |    🥇     |      36M  |     21ns  |  ±0.01%  |      48M  |
|  N-API Fib 10  |   -6.4%   |      34M  |     22ns  |  ±0.01%  |      45M  |

|      name      |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 50  |    🥇     |      24M  |     38ns  |  ±0.00%  |      26M  |
|  JS Fib 50     |   -51%    |      12M  |     92ns  |  ±0.01%  |      11M  |

|      name       |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|-----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 100  |    🥇     |      22M  |     49ns  |  ±0.01%  |      20M  |
|  JS Fib 100     |   -60%    |       9M  |    119ns  |  ±0.01%  |       8M  |

|      name       |  summary  |  ops/sec  |  time/op  |  margin  |  samples  |
|-----------------|:---------:|----------:|----------:|:--------:|----------:|
|  N-API Fib 200  |    🥇     |      13M  |     83ns  |  ±0.01%  |      12M  |
|  JS Fib 200     |   -66%    |       4M  |    241ns  |  ±0.01%  |       4M  |
