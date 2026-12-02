import pkg from '../package.json' with { type: 'json' };

export function cliVersion() {
  return pkg.version;
}
