import {readFile} from 'node:fs/promises';
import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('profiles and catalogue export complete BibTeX and RIS citations',async ({page})=>{
  await page.goto('miembros/carlos-edgardo-rodriguez-benites/');
  await expect(page.getByRole('heading',{name:'Publicaciones vinculadas'})).toBeVisible();
  await expect(page.locator('.profile-publications li')).toHaveCount(4);
  for(const label of ['BibTeX','RIS']){
    const [exported]=await Promise.all([page.waitForEvent('download'),page.getByRole('link',{name:label,exact:true}).first().click()]);
    const citation=await readFile(await exported.path(),'utf8');
    expect(citation).toContain('Carlos Rodriguez-Benites');
    expect(citation).toMatch(/10\.[0-9]+\//);
    expect(citation.startsWith(label==='BibTeX'?'@article{':'TY  - JOUR')).toBe(true);
  }
  await page.locator('.profile-publications li > a').first().click();
  await expect(page.locator('.publication'+new URL(page.url()).hash)).toBeVisible();
  await expect(page.locator('.publication-profiles').first().getByRole('link',{name:'Carlos Edgardo Rodriguez Benites'})).toBeVisible();
});

test('global search works in Spanish and English and returns relevant links',async ({page})=>{
  await page.goto('./');
  await page.locator('.header-tools').getByRole('link',{name:'Buscar',exact:true}).click();
  const input=page.getByRole('searchbox');
  await input.fill('Katherine Santos');
  const identical=page.locator('[data-search-item]:visible');
  await expect(identical).toHaveCount(1);
  await expect(identical).toContainText('Katherine Emilia Santos Cortijo');
  await input.press('Enter');
  expect(new URL(page.url()).searchParams.get('q')).toBe('Katherine Santos');
  await page.locator('.header-tools').getByRole('link',{name:'English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await expect(page.getByRole('heading',{name:'Search',exact:true})).toBeVisible();
  await input.fill('Quantum Information');
  await expect(page.getByRole('link',{name:'Introduction to Quantum Information',exact:true})).toBeVisible();
});

test('the theme persists between routes and the English switch keeps the current profile',async ({page})=>{
  await page.emulateMedia({colorScheme:'light'});
  await page.goto('miembros/fredy-medina-gamboa/');
  const locale=page.locator('.header-tools');
  await locale.getByRole('button',{name:'Modo oscuro'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await locale.getByRole('link',{name:'English',exact:true}).click();
  await expect(page).toHaveURL(/\/en\/members\/fredy-medina-gamboa\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await expect(locale.getByRole('button',{name:'Dark mode'})).toHaveAttribute('aria-pressed','true');
  await expect(page.getByRole('heading',{name:'Linked publications'})).toBeVisible();
  const report=await new AxeBuilder({page}).withRules(['color-contrast']).analyze();
  expect(report.violations.map(v=>v.nodes.map(n=>n.target))).toEqual([]);
  await locale.getByRole('link',{name:'Español',exact:true}).click();
  await expect(page).toHaveURL(/\/miembros\/fredy-medina-gamboa\/$/);
  await locale.getByRole('button',{name:'Modo oscuro'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await page.goto('en/');
  await expect(page.locator('.header-tools').getByRole('link',{name:'Español',exact:true})).toBeVisible();
  await page.locator('.header-tools').getByRole('link',{name:'Español',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','es');
  await page.goto('en/former-members/');
  await expect(page.getByRole('heading',{name:'Former members'})).toBeVisible();
});