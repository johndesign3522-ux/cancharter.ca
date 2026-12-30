import test from 'node:test';
import assert from 'node:assert/strict';
import { STORY_CHAPTERS } from '../data/charterData';
import {
  buildMailtoHref,
  clamp01,
  computeBlueprintZoneIndex,
  computeChapterLayerStyle,
  computeFrameIndex,
  computeOrbitalRotation,
  computeParallaxOffset,
  computeScrollLineScale,
  computeScrollStageTransform,
  computeSplitHorizonMotion,
  computeStaggeredCardParallax,
  computeStaggeredItemTransform,
  computeStoryState,
  computeTickerIndex,
  computeWheelRowFocus,
  computeWordRevealStyle,
  normalizeRoutePath,
  validateQuoteForm,
} from './scrollStory';

test('clamp01 clamps out-of-range and non-finite values', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.5), 1);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(Number.NaN), 0);
});

test('computeStoryState selects the right story chapter across scroll progress', () => {
  const start = computeStoryState(0.05, STORY_CHAPTERS, 10);
  assert.equal(start.activeChapterIndex, 0);
  assert.ok(start.videoTargetTime >= 0 && start.videoTargetTime < 1);

  const galley = computeStoryState(0.35, STORY_CHAPTERS, 10);
  assert.equal(galley.activeChapterIndex, 1);

  const cabin = computeStoryState(0.62, STORY_CHAPTERS, 10);
  assert.equal(cabin.activeChapterIndex, 2);

  const stateroom = computeStoryState(0.95, STORY_CHAPTERS, 10);
  assert.equal(stateroom.activeChapterIndex, 3);
  assert.ok(stateroom.videoTargetTime <= 9.92);
});

test('computeFrameIndex and computeChapterLayerStyle drive smooth 60fps hero scroll-through', () => {
  assert.equal(computeFrameIndex(0, 96), 0);
  assert.equal(computeFrameIndex(0.5, 96), 48);
  assert.equal(computeFrameIndex(1, 96), 95);

  const firstAtStart = computeChapterLayerStyle(0, STORY_CHAPTERS[0], 0, 4, false);
  assert.equal(firstAtStart.opacity, 1);
  assert.equal(firstAtStart.translateY, 0);

  const galleyMid = computeChapterLayerStyle(0.38, STORY_CHAPTERS[1], 1, 4, false);
  assert.equal(galleyMid.opacity, 1);
  assert.equal(galleyMid.isActive, true);

  const lastAtEnd = computeChapterLayerStyle(1, STORY_CHAPTERS[3], 3, 4, false);
  assert.equal(lastAtEnd.opacity, 1);
});

test('computeParallaxOffset respects reduced motion and centers at 0.5 progress', () => {
  assert.equal(computeParallaxOffset(0.2, 80, true), 0);
  assert.equal(computeParallaxOffset(0.5, 80, false), 0);
  assert.equal(computeParallaxOffset(0, 80, false), -40);
  assert.equal(computeParallaxOffset(1, 80, false), 40);
});

test('reference-video transition math computes opposing splits, tickers, and staggered cards', () => {
  const split = computeSplitHorizonMotion(0.8, false);
  assert.ok(split.leftX < 0);
  assert.ok(split.rightX > 0);
  assert.equal(computeSplitHorizonMotion(0.8, true).leftX, 0);

  assert.equal(computeTickerIndex(0.05, 6), 0);
  assert.equal(computeTickerIndex(0.95, 6), 5);

  const cards = computeStaggeredCardParallax(0.2, false);
  assert.ok(cards.cardTwoY > cards.cardOneY);
  assert.deepEqual(computeStaggeredCardParallax(0.2, true), { cardOneY: 0, cardTwoY: 0 });
});

test('section and subpage scroll stage helpers stay GPU-safe and respect reduced motion', () => {
  const mid = computeScrollStageTransform(
    0.5,
    { depthX: 40, depthY: -60, scaleFrom: 0.96, scaleTo: 1.04 },
    false
  );
  assert.equal(mid.translateX, 0);
  assert.equal(mid.translateY, 0);
  assert.equal(mid.scale, 1);
  assert.equal(mid.opacity, 1);

  const entry = computeScrollStageTransform(
    0.04,
    { depthY: -40, fadeInEnd: 0.16 },
    false
  );
  assert.ok(entry.opacity >= 0.25 && entry.opacity < 1);
  assert.ok(entry.translateY > 0);

  const reduced = computeScrollStageTransform(
    0.2,
    { depthX: 50, depthY: 50, scaleFrom: 0.9, scaleTo: 1.1 },
    true
  );
  assert.deepEqual(reduced, { translateX: 0, translateY: 0, scale: 1, opacity: 1 });

  assert.equal(computeOrbitalRotation(0.5, 48, false), 0);
  assert.equal(computeOrbitalRotation(1, 48, false), 24);
  assert.equal(computeOrbitalRotation(1, 48, true), 0);

  assert.ok(computeScrollLineScale(0.08, false) < 0.25);
  assert.equal(computeScrollLineScale(0.9, false), 1);
  assert.equal(computeScrollLineScale(0.1, true), 1);

  assert.equal(computeBlueprintZoneIndex(0.1, 4), 0);
  assert.equal(computeBlueprintZoneIndex(0.9, 4), 3);
});

test('normalizeRoutePath resolves all CanCharter page routes safely', () => {
  assert.equal(normalizeRoutePath('/'), '/');
  assert.equal(normalizeRoutePath('/about/'), '/about');
  assert.equal(normalizeRoutePath('/aircraft?type=heavy'), '/aircraft');
  assert.equal(normalizeRoutePath('/travel-agency-registration'), '/travel-agency-registration');
  assert.equal(normalizeRoutePath('/unknown-route'), '/');
});

test('validateQuoteForm enforces phone and email format', () => {
  const invalid = validateQuoteForm({
    name: 'Alex',
    phone: '123',
    email: 'invalid-email',
    from: 'Montreal',
    to: 'London',
    aircraft: 'Heavy Jets',
    message: '',
  });
  assert.ok(invalid.phone);
  assert.ok(invalid.email);

  const valid = validateQuoteForm({
    name: 'Alex',
    phone: '514-538-6226',
    email: 'alex@example.com',
    from: 'Montreal',
    to: 'London',
    aircraft: 'Heavy Jets',
    message: '4 passengers',
  });
  assert.deepEqual(valid, {});
});

test('buildMailtoHref encodes charter details targeting charters@cancharter.ca', () => {
  const href = buildMailtoHref({
    name: 'Claire Tremblay',
    phone: '514-555-0199',
    email: 'claire@example.com',
    from: 'Montreal (YUL)',
    to: 'New York (TEB)',
    aircraft: 'Very Light Jets',
    message: 'Next Tuesday departure',
  });
  assert.ok(href.startsWith('mailto:charters@cancharter.ca?subject='));
  assert.ok(href.includes('Montreal'));
  assert.ok(href.includes('New%20York'));
});

test('computeWordRevealStyle scrubs words sequentially from dimmed to full visibility', () => {
  const firstEarly = computeWordRevealStyle(0, 10, 0.2, { startAt: 0.06, endAt: 0.44 }, false);
  const lastEarly = computeWordRevealStyle(9, 10, 0.2, { startAt: 0.06, endAt: 0.44 }, false);
  assert.ok(firstEarly.opacity > lastEarly.opacity);
  assert.ok(firstEarly.translateY <= lastEarly.translateY);

  const settled = computeWordRevealStyle(9, 10, 0.5, { startAt: 0.06, endAt: 0.44 }, false);
  assert.equal(settled.opacity, 1);
  assert.equal(settled.translateY, 0);

  const reduced = computeWordRevealStyle(5, 10, 0.08, {}, true);
  assert.deepEqual(reduced, { opacity: 1, translateY: 0 });
});

test('computeStaggeredItemTransform cascades elements in order and respects reduced motion', () => {
  const item0 = computeStaggeredItemTransform(0, 4, 0.16, { startAt: 0.04, endAt: 0.42 }, false);
  const item3 = computeStaggeredItemTransform(3, 4, 0.16, { startAt: 0.04, endAt: 0.42 }, false);
  assert.ok(item0.opacity > item3.opacity);
  assert.ok(item0.translateY < item3.translateY);

  const done = computeStaggeredItemTransform(3, 4, 0.48, { startAt: 0.04, endAt: 0.42 }, false);
  assert.equal(done.opacity, 1);
  assert.equal(done.translateY, 0);
  assert.equal(done.scale, 1);

  assert.deepEqual(computeStaggeredItemTransform(2, 4, 0.1, {}, true), {
    opacity: 1,
    translateX: 0,
    translateY: 0,
    scale: 1,
  });
});

test('computeWheelRowFocus assigns peak luminance to active row and soft falloff to neighbors', () => {
  const center = computeWheelRowFocus(2, 2, false);
  const near = computeWheelRowFocus(3, 2, false);
  const far = computeWheelRowFocus(5, 2, false);
  assert.equal(center.isFocused, true);
  assert.equal(center.opacity, 1);
  assert.ok(near.opacity < center.opacity && near.opacity > far.opacity);
  assert.equal(computeWheelRowFocus(5, 2, true).opacity, 1);
});
