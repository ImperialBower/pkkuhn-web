/** The subtitle shows the web app version from Cargo.toml. */

import { readFileSync } from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { waitForBoot } from './helpers';

const cargoToml = readFileSync(path.join(__dirname, '..', 'Cargo.toml'), 'utf8');
const version = cargoToml.match(/^version = "(.+)"$/m)![1];
const line = `Kuhn Poker Trainer v${version} · Powered by pkcore + WebAssembly`;

test('subtitle shows the app version, and keeps it when the role changes', async ({ page }) => {
  await page.goto('/');
  await waitForBoot(page);
  await expect(page.locator('#subtitle')).toHaveText(`${line} · You are P0, AI is P1`);

  await page.locator('#role-p1').click();
  await expect(page.locator('#subtitle')).toHaveText(`${line} · You are P1, AI is P0`);
});
