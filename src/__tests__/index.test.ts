import { add, subtract, SignalPilot } from '../index';

describe('add', () => {
  it('adds two numbers', () => {
    expect(add(2, 3)).toBe(5);
  });
});

describe('subtract', () => {
  it('subtracts two numbers', () => {
    expect(subtract(5, 2)).toBe(3);
    expect(subtract(2, 5)).toBe(-3);
  });
});

describe('SignalPilot', () => {
  it('processes signals with amplitude', () => {
    const pilot = new SignalPilot(2);
    expect(pilot.process([1,2,3])).toEqual([2,4,6]);
  });

  it('retains a bounded history of processed signals', () => {
    const pilot = new SignalPilot(2, 3);
    expect(pilot.process([1,2,3,4])).toEqual([2,4,6,8]);
    expect(pilot.history).toEqual([4,6,8]);
    pilot.process([5]);
    expect(pilot.history).toEqual([6,8,10]);
  });

  it("resets history buffer", () => {
    const pilot = new SignalPilot(2, 3);
    pilot.process([1,2,3,4]);
    expect(pilot.history).toEqual([4,6,8]);
    pilot.reset();
    expect(pilot.history).toEqual([]);
    pilot.process([5]);
    expect(pilot.history).toEqual([10]);
  });

  it('maps history values through a transform without mutating history', () => {
    const pilot = new SignalPilot(2, 3);
    pilot.process([1,2,3,4]);
    expect(pilot.map(v => v * 10)).toEqual([40,60,80]);
    expect(pilot.history).toEqual([4,6,8]);
    expect(pilot.map((v, i) => v + i)).toEqual([4,7,10]);
  });

  it('returns an empty array from map when history is empty', () => {
    const pilot = new SignalPilot(2, 3);
    expect(pilot.map(v => v)).toEqual([]);
  });

  it('map supports thisArg parameter for context binding', () => {
    const pilot = new SignalPilot(1, 5);
    pilot.process([10, 20, 30, 40]);

    const obj = { logged: [] as number[] };
    const result = pilot.map(function(this: any, v: number) {
      this.logged.push(v);
      return v * 2;
    }, obj);

    expect(result).toEqual([20, 40, 60, 80]);
    expect(obj.logged).toEqual([10, 20, 30, 40]);
    expect(pilot.history).toEqual([10, 20, 30, 40]);
  });
});
