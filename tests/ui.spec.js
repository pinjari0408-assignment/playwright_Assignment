import { test, expect } from '@playwright/test';
import fs from 'fs';

test('Book Store UI Flow (Working Final)', async ({ page }) => {

  // Open Book Store directly
  await page.goto('https://demoqa.com/books');

  // Search book
  await page.fill('#searchBox', 'Learning JavaScript Design Patterns');

  // Validate book
  const book = page.locator('text=Learning JavaScript Design Patterns');
  await expect(book).toBeVisible();

  // Get details
  const title = await book.textContent();
  const author = await page.locator('text=Addy Osmani').textContent();
  const publisher = await page.locator("text=O'Reilly Media").textContent();

  // Write to file
  fs.writeFileSync('book.txt',
    `Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}`);
});