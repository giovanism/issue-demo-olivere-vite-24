# issue-demo-olivere-vite-24

## Setup

- Install node depedencies by running `pnpm i`
- Install go depedencies by running `go mod tidy`
- Build SPA with vite by running `pnpm build`
- Run go server by running `go run main.go`

## Expectation

Vite scaffold by default already set the project root to `index.html` as the entrypoint. As if configured with below
option.

```js
  rollupOptions: {
    input: '/index.html',
  },
```

Thus, rendering the entrypoint from `index.html` should be expected.

## Observation

`github.com/olivere/vite v0.1.0` renders using `fallback.html` by default and able to inject title meta tag and some js
