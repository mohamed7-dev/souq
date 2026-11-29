import { describe, expect, it } from 'vitest';
import { mergeAppConfig } from './merge-config.js';

describe('mergeAppConfig()', () => {
    describe('on invalid source or dest inputs', () => {
        it('returns dest if source not defined', () => {
            const dest = {
                foo: 'bar',
            };
            expect(mergeAppConfig<any>(dest, undefined as any).foo).toBe('bar');
        });
        it('returns dest if dest is not object', () => {
            const dest = [
                {
                    foo: 'bar',
                },
            ];
            expect(mergeAppConfig<any>(dest, { foo: 'baz' } as any)[0].foo).toBe('bar');
        });
        it('returns dest if src is not object', () => {
            const dest = {
                foo: 'bar',
            };
            const src = null;
            expect(mergeAppConfig<any>(dest, src as any).foo).toBe('bar');
        });
    });

    describe('mutability', () => {
        it("doesn't mutate the dest object", () => {
            const dest = {
                foo: 'bar',
            };
            const src = {
                foo: 'baz',
            };
            const mergedConfig = mergeAppConfig(dest as any, src as any);
            expect(mergedConfig).toEqual({
                foo: 'baz',
            });
            expect(dest).toEqual({
                foo: 'bar',
            });
        });
        it("doesn't mutate the nested objects", () => {
            const nested = {
                b: 5,
            };
            const dest = {
                a: nested,
            };
            const src = {
                d: 4,
            };
            const mergedConfig = mergeAppConfig(dest as any, src as any);
            expect(mergedConfig).toEqual({
                a: nested,
                d: 4,
            });
            expect(mergedConfig.a).not.toBe(nested);
        });
    });

    it('merges top level props', () => {
        const dest = {
            foo: 'bar',
            kept: true,
        };
        const src = {
            foo: 'baz',
        };
        expect(mergeAppConfig(dest as any, src as any)).toEqual({
            foo: 'baz',
            kept: true,
        });
    });

    it('merges nested props', () => {
        const dest = {
            a: { b: 1 },
            kept: true,
        };
        const src = {
            a: { b: 2 },
        };
        expect(mergeAppConfig(dest as any, src as any)).toEqual({
            a: { b: 2 },
            kept: true,
        });
    });

    it("doesn't merge arrays", () => {
        const dest = {
            a: [1],
            kept: true,
        };
        const src = {
            a: [2, 3],
        };
        expect(mergeAppConfig(dest as any, src as any)).toEqual({
            a: [2, 3],
            kept: true,
        });
    });

    it("doesn't merge keys of class instances. instead, it replaces the instances", () => {
        class Strategy1 {
            name = 'strategy-1';
        }
        class Strategy2 {
            name = 'strategy-2';
        }

        const dest = {
            strategy: new Strategy1(),
            kept: true,
        };
        const src = {
            strategy: new Strategy2(),
        };
        expect(mergeAppConfig(dest as any, src as any).strategy).toBeInstanceOf(Strategy2);
        expect(mergeAppConfig(dest as any, src as any).strategy.name).toBe('strategy-2');
    });

    it('preserves class instance methods when cloning the destination', () => {
        class LoggerStrategy {
            info(): string {
                return 'logged';
            }
        }

        const dest = {
            loggerStrategy: new LoggerStrategy(),
            kept: true,
        };
        const mergedConfig = mergeAppConfig(dest as any, { kept: false } as any);

        expect(mergedConfig.loggerStrategy).toBeInstanceOf(LoggerStrategy);
        expect(mergedConfig.loggerStrategy.info()).toBe('logged');
    });
});
