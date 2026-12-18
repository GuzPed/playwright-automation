---
name: playwright-locator
description: Analyze supplied HTML and choose the most resilient Playwright locator following Playwright best practices. Use when the user asks for a locator, selector, or the best way to target an HTML element in Playwright.
---

# Playwright Locator Selection

When the user supplies HTML, identify the intended target and return the most user-facing, stable, and uniquely scoped Playwright locator. Prefer locators that reflect how a user or assistive technology finds the element, not its implementation details.

HTML snippets may omit surrounding markup, CSS visibility, iframe boundaries, and runtime state. Infer only what the supplied HTML establishes; do not claim a locator is unique or an accessible name is computed when the snippet cannot prove it.

## Required analysis

1. Determine the target element. If the HTML includes several possible targets and the request does not make the target clear, ask which element to locate.
2. Derive the element's role and accessible name from native semantics and supplied accessible markup. Consider visible text, associated `<label>` elements, `aria-label`, `aria-labelledby`, and `alt` where applicable. Do not treat a CSS class, `id`, or `placeholder` as an accessible name.
3. Check whether a candidate locator is unique within the provided HTML. If the fragment is incomplete, state the assumption rather than claiming global uniqueness. Use an existing stable ancestor only when it is needed to disambiguate.
4. Choose the highest-ranked locator that is both meaningful and resilient. Do not select a lower-ranked method merely because it produces a shorter expression.
5. If the target is inside a supplied `<iframe>`, start with `page.frameLocator('<stable frame selector>')`. Do not use a page locator across frame boundaries.

## Locator preference order

Use the first applicable option:

1. `page.getByRole(role, { name: 'accessible name' })` for interactive controls, headings, lists, and other elements with a meaningful role and stable accessible name.
2. `page.getByLabel('label text')` for form controls with an associated visible label or accessible label.
3. `page.getByAltText('alternative text')` for an image or another element with a stable text alternative.
4. `page.getByPlaceholder('placeholder text')` only when a form control has no better role/name or label-based locator.
5. `page.getByText('visible text', { exact: true })` for stable, user-visible text that identifies a non-interactive element or is the clearest target.
6. `page.getByTitle('title text')` only when the title attribute is the intended stable user-facing identifier.
7. `page.getByTestId('test-id')` when a stable, intentionally exposed test ID is available and no stronger user-facing locator applies. Assume Playwright's default `data-testid` only unless the user supplies the project's custom test-id attribute configuration.
8. A CSS locator only as a last resort. Prefer stable semantic attributes such as `[data-testid='...']`, `[name='...']`, or `[aria-label='...']`; do not use generated classes, framework-specific attributes, indexes, or DOM structure unless unavoidable.
9. An XPath locator only when CSS cannot express the required relationship, such as selecting an element based on complex text traversal. Keep it relative and attribute-based; never use an absolute XPath.

## Rules for robust locators

- Prefer `getByText()` over `page.locator('text=...')`. Do not use `nth()`, `first()`, or `last()` to hide an ambiguity. Scope the locator through a meaningful parent or filter it by stable content instead, for example:

  ```ts
  page
    .getByRole('listitem')
    .filter({ hasText: 'Product 2' })
    .getByRole('button', { name: 'Add to cart' })
  ```

- A positional locator is acceptable only when position is the actual user-visible contract and no stable semantic distinction exists. State that limitation instead of presenting it as robust.
- Prefer a button's accessible name over its inner markup. Icon-only controls must have an accessible name; otherwise state that the markup needs one.
- Do not use placeholders as a substitute for missing labels when recommending accessible markup. You may use `getByPlaceholder` only as the best available locator.
- Treat dynamic values, randomized IDs, generated CSS classes, positional selectors, and deeply chained DOM selectors as unstable.
- Use `exact: true` for text or accessible-name matching only when an exact stable value is available and needed to avoid an unintended partial match.
- Use regular expressions only when dynamic content is intentional and the stable portion is sufficiently specific.
- Do not invent attributes, text, roles, test IDs, or surrounding markup that are not present in the supplied HTML.
- When no resilient locator is possible, say what small markup improvement would enable one, such as adding a visible label, accessible name, or stable test ID.

## Response format

Return exactly:

````md
```ts
<locator expression>
```

**Why:** <one concise sentence explaining why this method is the most resilient choice.>
````

Use single quotes for JavaScript string values. Return a locator expression beginning with `page`, or `page.frameLocator(...)` for iframe content, not a complete test. If the target is unclear or no suitable locator exists, ask a concise question or state the required markup improvement instead of guessing.
