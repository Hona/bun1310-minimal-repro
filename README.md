# Bun standalone + worker + `.env` crash repro

## Environment

- Windows
- Bun `1.3.10-canary.104`

## Trigger

The crash requires all three:

- standalone executable built with `compile.autoloadDotenv = false`
- runtime cwd contains a `.env` file
- executable calls `new Worker(...)`

Removing any one of those stops reproducing here.

## Repro

```sh
bun repro-short.ts
```

`repro-short.ts` generates a tiny standalone program whose entire runtime body is:

```ts
new Worker("data:text/javascript,");
```

Expected:

- clean exit

Actual:

- standalone executable crashes with Bun panic

```txt
panic(thread ...): Internal assertion failure: `ThreadLock` is locked by thread ..., not thread ...
```

## Non-factors

- custom worker files
- worker contents
- explicit `env` passing
- `process.chdir()`
- extra exec flags

## Sanity checks

- removing `.env` avoids the crash
- leaving `autoloadDotenv` at its default avoids the crash
- removing the `Worker` avoids the crash
