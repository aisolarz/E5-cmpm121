import { hasCrate, type Puzzle } from "../core/mod.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  let filled = 0;
  for (const goal of puzzle.layout.goals) {
    if (hasCrate(puzzle, goal)) {
      filled = filled + 1;
    }
  }
  const total = puzzle.layout.goals.length;
  return <p>Goals filled: {filled} of {total}</p>;
}
