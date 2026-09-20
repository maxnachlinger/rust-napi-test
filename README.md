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
v24.21.0
```

| name         | summary | ops/sec | time/op | margin | samples |
|--------------|:-------:|--------:|--------:|:------:|--------:|
| N-API Fib 10 |  -55%   |     13M |    83ns | ±0.01% |     12M |
| JS Fib 10    |   🥇    |     28M |    28ns | ±0.01% |     35M |

| name         | summary | ops/sec | time/op | margin | samples |
|--------------|:-------:|--------:|--------:|:------:|--------:|
| N-API Fib 50 |   🥇    |     10M |   102ns | ±0.01% |     10M |
| JS Fib 50    |  -2.7%  |     10M |   106ns | ±0.01% |      9M |

| name          | summary | ops/sec | time/op | margin | samples |
|---------------|:-------:|--------:|--------:|:------:|--------:|
| N-API Fib 100 |   🥇    |      8M |   121ns | ±0.01% |      8M |
| JS Fib 100    |  -37%   |      5M |   194ns | ±0.01% |      5M |

| name          | summary | ops/sec | time/op | margin | samples |
|---------------|:-------:|--------:|--------:|:------:|--------:|
| N-API Fib 200 |   🥇    |      7M |   156ns | ±0.01% |      6M |
| JS Fib 200    |  -58%   |      3M |   380ns | ±0.01% |      3M |