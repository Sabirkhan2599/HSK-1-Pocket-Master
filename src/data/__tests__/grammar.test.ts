import { describe, expect, it } from 'vitest';
import { GRAMMAR_SYLLABUS } from '../grammarSyllabus';
import { GRAMMAR_CATEGORIES, GRAMMAR_POINTS, TENSE_MAP, grammarForTense } from '../grammar';

describe('grammar guide', () => {
  it('lists the official HSK 3.0 grammar points for HSK 1-4', () => {
    const perLevel = [1, 2, 3, 4].map((l) => GRAMMAR_SYLLABUS.filter((s) => s.level === l).length);
    expect(perLevel).toEqual([70, 78, 96, 95]);
  });

  it('teaches every official grammar point at its own level', () => {
    for (const item of GRAMMAR_SYLLABUS) {
      const lessons = GRAMMAR_POINTS.filter((g) => g.covers.includes(item.id));
      expect(lessons.length, `${item.id} ${item.name}`).toBeGreaterThan(0);
      expect(lessons.every((g) => g.level === item.level), `${item.id} is taught at the wrong level`).toBe(true);
    }
  });

  it('only refers to real syllabus points', () => {
    const ids = new Set(GRAMMAR_SYLLABUS.map((s) => s.id));
    for (const g of GRAMMAR_POINTS) for (const c of g.covers) expect(ids.has(c), `${g.id} → ${c}`).toBe(true);
  });

  it('has unique ids and complete lessons', () => {
    const ids = GRAMMAR_POINTS.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    const categories = new Set(GRAMMAR_CATEGORIES.map((c) => c.id));
    for (const g of GRAMMAR_POINTS) {
      expect(categories.has(g.category), g.id).toBe(true);
      expect(g.patterns.length, g.id).toBeGreaterThan(0);
      expect(g.examples.length, g.id).toBeGreaterThanOrEqual(2);
      expect(g.quiz.length, g.id).toBeGreaterThan(0);
      for (const e of g.examples) {
        expect(e.zh && e.py && e.en, `${g.id}: ${e.zh}`).toBeTruthy();
      }
      for (const q of g.quiz) {
        expect(q.options.length, `${g.id}: ${q.question}`).toBeGreaterThanOrEqual(2);
        expect(new Set(q.options).size, `${g.id}: duplicate options`).toBe(q.options.length);
      }
    }
  });

  it('links every tense on the Time & tense map to at least one lesson', () => {
    for (const t of TENSE_MAP) expect(grammarForTense(t.key).length, t.key).toBeGreaterThan(0);
  });
});
