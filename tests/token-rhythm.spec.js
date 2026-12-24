import { test, expect } from '../playwright/harness/sliceFixtures.js';
import {
  ALL_CANONICAL_THEME_TOKENS,
  ALL_TIER1_STRUCTURAL_TOKENS,
  ALL_TIER2_FAMILY_TOKENS,
} from '../scripts/token-contract.mjs';

/**
 * Token Design System runtime, geometry, and responsive conformance suite.
 *
 * Phase 0: verifies canonical Tier 1 & Tier 2 token resolution in LIGHT/DARK,
 *          fine-pointer 32/40/48px scale, subtree `[data-slice-density]` scaling,
 *          coarse-pointer 40/44/52px + 16px iOS field floor, and reduced-motion collapse.
 * Phase 1: verifies real single-line control height parity across Button, Input,
 *          Select, DatePicker, DropDown, and ColorPicker (fine, compact density, coarse),
 *          iOS 16px field font-size floor on real form inputs, and Tier 2 family skinning.
 * Phase 2: adds full Sticker Book token-only skinning across cards, modals, and overlays.
 */

const SIZES = ['sm', 'md', 'lg'];

async function measureCssLength(page, cssExpr, parentSelector = 'body') {
  return page.evaluate(({ expr, sel }) => {
    const parent = document.querySelector(sel) || document.body;
    const probe = document.createElement('div');
    probe.style.cssText = `position:fixed;visibility:hidden;pointer-events:none;height:${expr};`;
    parent.appendChild(probe);
    const px = Math.round(probe.getBoundingClientRect().height * 10) / 10;
    probe.remove();
    return px;
  }, { expr: cssExpr, sel: parentSelector });
}

async function measureControlHeights(page, { containerAttrs = '' } = {}) {
  return page.evaluate(async ({ sizes, attrs }) => {
    const stage = document.createElement('div');
    stage.style.cssText = 'padding:16px;width:720px;display:flex;flex-direction:column;gap:12px;';
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) stage.setAttribute(k, v);
    }
    document.body.appendChild(stage);

    const round = (n) => Math.round(n * 10) / 10;
    const out = {};

    try {
      for (const size of sizes) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;';
        stage.appendChild(row);

        const btn = await slice.build('Button', { value: 'Save', size });
        const inp = await slice.build('Input', { size, value: 'ada@example.com' });
        const sel = await slice.build('Select', {
          size,
          options: [{ label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b' }],
        });
        const dp = await slice.build('DatePicker', { size });
        const dd = await slice.build('DropDown', {
          label: 'Actions',
          size,
          options: [{ text: 'Edit', callback: () => {} }],
        });
        const cp = await slice.build('ColorPicker', { size, value: '#9333ea' });
        const sw = await slice.build('Switch', { size, label: 'Notify', checked: true });
        const cb = await slice.build('Checkbox', { size, label: 'Accept', checked: true });

        row.append(btn, inp, sel, dp, dd, cp, sw, cb);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

        out[size] = {
          Button: round(btn.querySelector('.slice_button').getBoundingClientRect().height),
          Input: round(inp.querySelector('.slice_input').getBoundingClientRect().height),
          Select: round(sel.querySelector('.slice_select_container').getBoundingClientRect().height),
          DatePicker: round(dp.querySelector('.slice_datepicker_field').getBoundingClientRect().height),
          DropDown: round(dd.querySelector('.slice_dropdown').getBoundingClientRect().height),
          ColorPicker: round(cp.querySelector('.slice_color_picker__control').getBoundingClientRect().height),
          Switch: round(sw.querySelector('.slice_switch_container').getBoundingClientRect().height),
          Checkbox: round(cb.querySelector('.slice_checkbox_container').getBoundingClientRect().height),
        };
      }
      return out;
    } finally {
      slice.controller.destroyByContainer(stage);
      stage.remove();
    }
  }, { sizes: SIZES, attrs: containerAttrs });
}

test.describe('Token Design System — Phase 0 foundation', () => {
  test('LIGHT and DARK themes resolve every canonical Tier 1 and Tier 2 token on :root', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const tokenList = [...ALL_CANONICAL_THEME_TOKENS];

    for (const theme of ['LIGHT', 'DARK']) {
      await h.page.evaluate(async (name) => {
        await slice.setTheme(name);
      }, theme);

      const missing = await h.page.evaluate((tokens) => {
        const style = getComputedStyle(document.documentElement);
        return tokens.filter((name) => !style.getPropertyValue(name).trim());
      }, tokenList);

      expect(missing, `Missing resolved tokens on :root for theme=${theme}`).toEqual([]);
    }
  });

  test('desktop fine-pointer control scale resolves to 32 / 40 / 48px and responds to data-slice-density', async ({ mountHtml }) => {
    const h = await mountHtml(
      '<div id="compact-scope" data-slice-density="compact"></div>' +
      '<div id="custom-scope" data-slice-density style="--slice-density: 0.75;"></div>'
    );

    expect(await measureCssLength(h.page, 'var(--slice-control-height-sm)')).toBe(32);
    expect(await measureCssLength(h.page, 'var(--slice-control-height-md)')).toBe(40);
    expect(await measureCssLength(h.page, 'var(--slice-control-height-lg)')).toBe(48);
    expect(await measureCssLength(h.page, 'var(--slice-field-font-min)')).toBe(0);

    expect(await measureCssLength(h.page, 'var(--slice-control-height-sm)', '#compact-scope')).toBe(28);
    expect(await measureCssLength(h.page, 'var(--slice-control-height-md)', '#compact-scope')).toBe(35);
    expect(await measureCssLength(h.page, 'var(--slice-control-height-lg)', '#compact-scope')).toBe(42);
    expect(await measureCssLength(h.page, 'var(--slice-control-height-md)', '#custom-scope')).toBe(30);
  });

  test('prefers-reduced-motion: reduce collapses motion duration tokens at :root', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    await h.page.emulateMedia({ reducedMotion: 'reduce' });

    const durations = await h.page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return {
        fast: style.getPropertyValue('--slice-duration-fast').trim(),
        base: style.getPropertyValue('--slice-duration-base').trim(),
        slow: style.getPropertyValue('--slice-duration-slow').trim(),
      };
    });

    expect(durations.fast).toBe('0.01ms');
    expect(durations.base).toBe('0.01ms');
    expect(durations.slow).toBe('0.01ms');
  });

  test('coarse touch context scales control heights to 40 / 44 / 52px and enforces 16px iOS field floor', async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      baseURL,
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();

    try {
      await page.goto('/__test');
      await page.waitForFunction(() => Boolean(window.slice?.stylesManager?.themeManager?.currentTheme));

      expect(await page.evaluate(() => window.matchMedia('(pointer: coarse)').matches)).toBe(true);
      expect(await measureCssLength(page, 'var(--slice-control-height-sm)')).toBe(40);
      expect(await measureCssLength(page, 'var(--slice-control-height-md)')).toBe(44);
      expect(await measureCssLength(page, 'var(--slice-control-height-lg)')).toBe(52);
      expect(await measureCssLength(page, 'var(--slice-field-font-min)')).toBe(16);
      expect(await measureCssLength(page, 'var(--slice-touch-target)')).toBe(44);
      expect(await measureCssLength(page, 'var(--slice-gutter)')).toBe(12);
    } finally {
      await context.close();
    }
  });

  test('Tier 1 and Tier 2 token counts remain non-empty and exported from contract registry', async () => {
    expect(ALL_TIER1_STRUCTURAL_TOKENS.length).toBeGreaterThanOrEqual(50);
    expect(ALL_TIER2_FAMILY_TOKENS.length).toBeGreaterThanOrEqual(20);
  });
});

test.describe('Token Design System — Phase 1 control rhythm & family skinning', () => {
  test('all 6 single-line controls share exact height parity at sm (32px), md (40px), and lg (48px)', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const expected = { sm: 32, md: 40, lg: 48 };
    const measured = await measureControlHeights(h.page);

    for (const size of SIZES) {
      for (const [name, px] of Object.entries(measured[size])) {
        expect(
          Math.abs(px - expected[size]),
          `${name} at size=${size} measured ${px}px, expected ${expected[size]}px (all: ${JSON.stringify(measured[size])})`
        ).toBeLessThanOrEqual(0.5);
      }
    }
  });

  test('all 6 single-line controls scale together under data-slice-density="compact" (28 / 35 / 42px)', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const expected = { sm: 28, md: 35, lg: 42 };
    const measured = await measureControlHeights(h.page, {
      containerAttrs: { 'data-slice-density': 'compact' },
    });

    for (const size of SIZES) {
      for (const [name, px] of Object.entries(measured[size])) {
        expect(
          Math.abs(px - expected[size]),
          `${name} compact at size=${size} measured ${px}px, expected ${expected[size]}px`
        ).toBeLessThanOrEqual(0.5);
      }
    }
  });

  test('coarse touch context aligns real single-line controls to 40 / 44 / 52px and keeps all form fields >= 16px', async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      baseURL,
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();

    try {
      await page.goto('/__test');
      await page.waitForFunction(() => Boolean(window.slice?.stylesManager?.themeManager?.currentTheme));

      const expected = { sm: 40, md: 44, lg: 52 };
      const measured = await measureControlHeights(page);

      for (const size of SIZES) {
        for (const [name, px] of Object.entries(measured[size])) {
          expect(
            Math.abs(px - expected[size]),
            `coarse ${name} at size=${size} measured ${px}px, expected ${expected[size]}px`
          ).toBeLessThanOrEqual(0.5);
        }
      }

      const fontSizes = await page.evaluate(async () => {
        const stage = document.createElement('div');
        document.body.appendChild(stage);
        try {
          const inp = await slice.build('Input', { size: 'sm', value: 'hello' });
          const sel = await slice.build('Select', { size: 'sm', options: [{ label: 'One', value: '1' }] });
          const dp = await slice.build('DatePicker', { size: 'sm' });
          const ta = await slice.build('Textarea', { size: 'sm', value: 'notes' });
          stage.append(inp, sel, dp, ta);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          return {
            Input: parseFloat(getComputedStyle(inp.querySelector('.input_area')).fontSize),
            Select: parseFloat(getComputedStyle(sel.querySelector('.slice_select')).fontSize),
            DatePicker: parseFloat(getComputedStyle(dp.querySelector('.slice_datepicker_input')).fontSize),
            Textarea: parseFloat(getComputedStyle(ta.querySelector('.textarea_area')).fontSize),
          };
        } finally {
          slice.controller.destroyByContainer(stage);
          stage.remove();
        }
      });

      for (const [name, fs] of Object.entries(fontSizes)) {
        expect(fs, `coarse ${name} font-size should be >= 16px to prevent iOS auto-zoom`).toBeGreaterThanOrEqual(16);
      }
    } finally {
      await context.close();
    }
  });

  test('Tier 2 family tokens reskin Button and Input (Sticker Book treatment) with zero component CSS edits', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');

    const result = await h.page.evaluate(async () => {
      const stage = document.createElement('div');
      stage.style.cssText = [
        '--slice-border-width: 2px',
        '--slice-radius-md: 10px',
        '--slice-focus-shadow: none',
        '--slice-action-border-color: rgb(26, 26, 46)',
        '--slice-action-shadow: 3px 3px 0px rgb(26, 26, 46)',
        '--slice-action-ripple-display: none',
        '--slice-field-border-color: rgb(231, 225, 210)',
      ].join(';');
      document.body.appendChild(stage);

      try {
        const btn = await slice.build('Button', { value: 'Sticker CTA' });
        const inp = await slice.build('Input', { value: 'hello' });
        stage.append(btn, inp);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

        const btnEl = btn.querySelector('.slice_button');
        const inpEl = inp.querySelector('.slice_input');
        inp.querySelector('.input_area').focus();
        await new Promise((r) => requestAnimationFrame(r));

        const btnStyle = getComputedStyle(btnEl);
        const rippleStyle = getComputedStyle(btnEl, '::after');
        const inpStyle = getComputedStyle(inpEl);

        return {
          btnBorderWidth: btnStyle.borderTopWidth,
          btnBorderColor: btnStyle.borderTopColor,
          btnRadius: btnStyle.borderTopLeftRadius,
          btnShadow: btnStyle.boxShadow,
          rippleDisplay: rippleStyle.display,
          inpBorderWidth: inpStyle.borderTopWidth,
          inpRadius: inpStyle.borderTopLeftRadius,
          inpFocusShadow: inpStyle.boxShadow,
        };
      } finally {
        slice.controller.destroyByContainer(stage);
        stage.remove();
      }
    });

    expect(result.btnBorderWidth).toBe('2px');
    expect(result.btnBorderColor).toBe('rgb(26, 26, 46)');
    expect(result.btnRadius).toBe('10px');
    expect(result.btnShadow).toContain('3px 3px 0px');
    expect(result.rippleDisplay).toBe('none');
    expect(result.inpBorderWidth).toBe('2px');
    expect(result.inpRadius).toBe('10px');
    expect(result.inpFocusShadow).toBe('none');
  });
});

test.describe('Token Design System — Phase 2 surfaces, overlays & full Sticker Book skin', () => {
  test('Tabs triggers align with the 32 / 40 / 48px control scale', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const measured = await h.page.evaluate(async (sizes) => {
      const stage = document.createElement('div');
      document.body.appendChild(stage);
      const out = {};
      try {
        for (const size of sizes) {
          const tabs = await slice.build('Tabs', {
            size,
            items: [{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta' }],
          });
          stage.appendChild(tabs);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          out[size] = Math.round(tabs.querySelector('[role="tab"]').getBoundingClientRect().height * 10) / 10;
        }
        return out;
      } finally {
        slice.controller.destroyByContainer(stage);
        stage.remove();
      }
    }, SIZES);

    expect(Math.abs(measured.sm - 32)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(measured.md - 40)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(measured.lg - 48)).toBeLessThanOrEqual(0.5);
  });

  test('Conclave Sticker Book token block reskins controls, Card, Modal, and TourOverlay with zero CSS forks', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');

    const styles = await h.page.evaluate(async () => {
      const stage = document.createElement('div');
      stage.style.cssText = [
        '--slice-border-width: 2px',
        '--slice-radius-md: 10px',
        '--slice-radius-lg: 14px',
        '--slice-radius-xl: 18px',
        '--slice-shadow-md: 4px 4px 0px rgb(26, 26, 46)',
        '--slice-shadow-lg: 6px 6px 0px rgb(26, 26, 46)',
        '--slice-font-display: Georgia, serif',
        '--slice-focus-shadow: none',
        '--slice-action-border-color: rgb(26, 26, 46)',
        '--slice-action-shadow: 3px 3px 0px rgb(26, 26, 46)',
        '--slice-action-ripple-display: none',
        '--slice-overlay-border-color: rgb(26, 26, 46)',
      ].join(';');
      document.body.appendChild(stage);

      try {
        const card = await slice.build('Card', {
          title: 'Decision Card',
          text: 'Zero-fork skin test',
          variant: 'elevated',
        });
        const modal = await slice.build('Modal', {
          title: 'Confirm consensus',
          content: 'Are you ready?',
          open: true,
        });
        const dd = await slice.build('DropDown', {
          label: 'Options',
          options: [{ text: 'Export', callback: () => {} }],
        });
        const tour = await slice.build('TourOverlay', {});
        stage.append(card, modal, dd, tour);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

        const cardStyle = getComputedStyle(card);
        const cardTitleStyle = getComputedStyle(card.querySelector('.slice-card__title'));
        const dialogEl = modal.querySelector('.slice-modal');
        const dialogStyle = getComputedStyle(dialogEl);
        const modalTitleStyle = getComputedStyle(modal.querySelector('.slice-modal__title'));
        const ddBtnStyle = getComputedStyle(dd.querySelector('.slice_dropdown'));
        const tourCardStyle = getComputedStyle(tour.querySelector('.slice-tour-overlay__card'));

        return {
          cardRadius: cardStyle.borderTopLeftRadius,
          cardShadow: cardStyle.boxShadow,
          cardTitleFont: cardTitleStyle.fontFamily,
          modalBorderWidth: dialogStyle.borderLeftWidth,
          modalBorderColor: dialogStyle.borderLeftColor,
          modalRadius: dialogStyle.borderTopLeftRadius,
          modalShadow: dialogStyle.boxShadow,
          modalTitleFont: modalTitleStyle.fontFamily,
          ddBorderWidth: ddBtnStyle.borderTopWidth,
          ddShadow: ddBtnStyle.boxShadow,
          tourBorderWidth: tourCardStyle.borderTopWidth,
          tourBorderColor: tourCardStyle.borderTopColor,
          tourRadius: tourCardStyle.borderTopLeftRadius,
          tourShadow: tourCardStyle.boxShadow,
        };
      } finally {
        slice.controller.destroyByContainer(stage);
        stage.remove();
      }
    });

    expect(styles.cardRadius).toBe('14px');
    expect(styles.cardShadow).toContain('4px 4px 0px');
    expect(styles.cardTitleFont).toContain('Georgia');

    expect(styles.modalBorderWidth).toBe('2px');
    expect(styles.modalBorderColor).toBe('rgb(26, 26, 46)');
    expect(styles.modalRadius).toBe('18px');
    expect(styles.modalShadow).toContain('6px 6px 0px');
    expect(styles.modalTitleFont).toContain('Georgia');

    expect(styles.ddBorderWidth).toBe('2px');
    expect(styles.ddShadow).toContain('3px 3px 0px');

    expect(styles.tourBorderWidth).toBe('2px');
    expect(styles.tourBorderColor).toBe('rgb(26, 26, 46)');
    expect(styles.tourRadius).toBe('18px');
    expect(styles.tourShadow).toContain('6px 6px 0px');
  });
});
