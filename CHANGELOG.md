# Changelog

## 1.9.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.8.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.7.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.6.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.5.1 — work-in-progress checkpoint

- SignalPilot.map(transform, thisArg) now supports optional thisArg parameter for context binding, fully compatible with Array.prototype.map signature.
- Added generic type parameter U to map method.
- map does not mutate history; empty history yields an empty array.

## 1.5.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## Unreleased — feat-signal-map
- SignalPilot.map(transform) returns a new array of transformed history values without mutating history.
- Added tests covering transform, index argument, non-mutation, and empty-history cases.
- Added test coverage for map with thisArg parameter for context binding.

## 1.4.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.3.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.2.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## Unreleased — feat-signal-history
- SignalPilot accepts an optional `maxBuffer` and exposes a bounded `history` getter of recent processed values.
- Added test covering bounded history retention.

## 1.1.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.0.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.
