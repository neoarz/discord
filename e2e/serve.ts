import { createServer } from 'node:net';

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      server.close(() => resolve(port));
    });
  });
}

export async function serve(command: readonly string[], cwd: string): Promise<{ readonly origin: string; stop(): void }> {
  const port = await freePort();
  const origin = `http://localhost:${port}`;
  const server = Bun.spawn(['bunx', ...command, '--port', String(port), '--strictPort'], { cwd, stdout: 'ignore', stderr: 'pipe' });
  for (let attempt = 0; attempt < 120; attempt++) {
    if (server.exitCode !== null) throw new Error(`${command.join(' ')} stopped: ${await new Response(server.stderr).text()}`);
    if (await fetch(origin).then(({ ok }) => ok, () => false)) return { origin, stop: () => server.kill() };
    await Bun.sleep(250);
  }
  server.kill();
  throw new Error(`${command.join(' ')} did not answer`);
}
