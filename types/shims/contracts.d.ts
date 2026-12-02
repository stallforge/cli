export const SLOTS: {
  slots: { name: string; mode: string; handlers?: string[] | null; scope?: string | null }[];
};
export function sdkSatisfies(range: string, version: string): boolean;
export function explainRange(range: string, version: string): string;
export function validateManifestText(text: string): {
  ok: boolean;
  errors: string[];
  manifest?: any;
};
export function getShape(slot: string): any;
export function exampleOf(slot: string, handler: string): any;
export const brand: {
  displayName: string;
  slug: string;
  packageScope: string;
  cliName: string;
};
