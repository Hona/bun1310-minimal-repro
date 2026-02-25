await Bun.write("r.ts", 'new Worker("data:text/javascript,")\n');
await Bun.build({
  entrypoints: ["./r.ts"],
  compile: {
    autoloadDotenv: false,
    target: "bun-windows-x64",
    outfile: "./r.exe",
  },
});
Bun.spawnSync(["./r.exe"], {
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
});
