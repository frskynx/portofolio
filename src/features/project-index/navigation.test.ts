import assert from 'node:assert/strict';
import test from 'node:test';
import { projects } from '../../data/projects.ts';
import { projectedInertiaPosition, relativePosition, wrapIndex } from './navigation.ts';

test('portfolio data contains eight unique project routes', () => {
  assert.equal(projects.length, 8);
  assert.equal(new Set(projects.map((project) => project.slug)).size, 8);
});

test('project covers stay separate from numbered gallery assets', () => {
  for (const project of projects) {
    assert.ok(project.cover?.endsWith('/cover.webp'), `${project.slug} needs a cover.webp path`);
    project.gallery.forEach((image, index) => {
      assert.equal(image.src, `/assets/projects/${project.slug}/gallery-${String(index + 1).padStart(2, '0')}.webp`);
    });
  }
});

test('Ngolabor gallery keeps its first screenshot separate from the cover path', () => {
  const ngolabor = projects.find((project) => project.slug === 'ngolabor');
  assert.equal(ngolabor?.gallery[0].title, 'Executive command center');
  assert.equal(ngolabor?.gallery[0].src, '/assets/projects/ngolabor/gallery-01.webp');
});

test('wrapIndex supports forward and reverse circular navigation', () => {
  assert.equal(wrapIndex(8, 8), 0);
  assert.equal(wrapIndex(-1, 8), 7);
  assert.equal(wrapIndex(17, 8), 1);
});

test('projected inertia anticipates the destination while braking starts', () => {
  assert.equal(projectedInertiaPosition(0.2, 0.04), 1);
  assert.equal(projectedInertiaPosition(7.8, 0.04), 8);
});

test('relativePosition finds the shortest offset across the circular seam', () => {
  assert.equal(relativePosition(0, 7.5, 8), 0.5);
  assert.equal(relativePosition(7, 0, 8), -1);
  assert.equal(relativePosition(3, 1, 8), 2);
});
