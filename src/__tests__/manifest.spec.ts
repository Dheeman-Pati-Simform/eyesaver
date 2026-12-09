import { describe, it, expect } from 'vitest';
import manifest from '../manifest.json';

// Keys are root-relative paths ("/src/...", "/public/...").
const sourceFiles = import.meta.glob('/src/**/*.{ts,html}');
const publicIcons = import.meta.glob('/public/icons/*.png');

describe('extension manifest', () => {
  it('is a Manifest V3 manifest', () => {
    expect(manifest.manifest_version).toBe(3);
  });

  it('points the service worker at an existing source file', () => {
    expect(sourceFiles).toHaveProperty(['/' + manifest.background.service_worker]);
  });

  it('points the popup at an existing source file', () => {
    expect(sourceFiles).toHaveProperty(['/' + manifest.action.default_popup]);
  });

  it('references only icons that exist under public/', () => {
    const paths = [
      ...Object.values(manifest.icons),
      ...Object.values(manifest.action.default_icon),
    ];
    expect(paths.length).toBeGreaterThan(0);
    for (const p of paths) {
      expect(publicIcons).toHaveProperty(['/public/' + p]);
    }
  });

  it('declares the permissions the extension uses', () => {
    expect(manifest.permissions).toEqual(
      expect.arrayContaining(['notifications', 'storage', 'alarms']),
    );
  });
});
