export type Difficulty = "easy" | "medium" | "hard";

export type SudokuGrid = number[][];

export type SudokuPuzzle = {
  id: string;
  title: string;
  difficulty: Difficulty;
  puzzle: SudokuGrid;
  solution: SudokuGrid;
};

export const difficultyLabels: Record<Difficulty, string> = {
  easy: "簡單",
  medium: "中等",
  hard: "困難",
};

export const sudokuPuzzles: SudokuPuzzle[] = [
  {
    id: "lesson-easy-001",
    title: "入門練習題",
    difficulty: "easy",
    puzzle: [
      [5, 3, 0, 0, 7, 0, 0, 0, 0],
      [6, 0, 0, 1, 9, 5, 0, 0, 0],
      [0, 9, 8, 0, 0, 0, 0, 6, 0],
      [8, 0, 0, 0, 6, 0, 0, 0, 3],
      [4, 0, 0, 8, 0, 3, 0, 0, 1],
      [7, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 6, 0, 0, 0, 0, 2, 8, 0],
      [0, 0, 0, 4, 1, 9, 0, 0, 5],
      [0, 0, 0, 0, 8, 0, 0, 7, 9],
    ],
    solution: [
      [5, 3, 4, 6, 7, 8, 9, 1, 2],
      [6, 7, 2, 1, 9, 5, 3, 4, 8],
      [1, 9, 8, 3, 4, 2, 5, 6, 7],
      [8, 5, 9, 7, 6, 1, 4, 2, 3],
      [4, 2, 6, 8, 5, 3, 7, 9, 1],
      [7, 1, 3, 9, 2, 4, 8, 5, 6],
      [9, 6, 1, 5, 3, 7, 2, 8, 4],
      [2, 8, 7, 4, 1, 9, 6, 3, 5],
      [3, 4, 5, 2, 8, 6, 1, 7, 9],
    ],
  },
  {
    id: "lesson-medium-001",
    title: "中階推理題",
    difficulty: "medium",
    puzzle: [
      [0, 0, 0, 2, 6, 0, 7, 0, 1],
      [6, 8, 0, 0, 7, 0, 0, 9, 0],
      [1, 9, 0, 0, 0, 4, 5, 0, 0],
      [8, 2, 0, 1, 0, 0, 0, 4, 0],
      [0, 0, 4, 6, 0, 2, 9, 0, 0],
      [0, 5, 0, 0, 0, 3, 0, 2, 8],
      [0, 0, 9, 3, 0, 0, 0, 7, 4],
      [0, 4, 0, 0, 5, 0, 0, 3, 6],
      [7, 0, 3, 0, 1, 8, 0, 0, 0],
    ],
    solution: [
      [4, 3, 5, 2, 6, 9, 7, 8, 1],
      [6, 8, 2, 5, 7, 1, 4, 9, 3],
      [1, 9, 7, 8, 3, 4, 5, 6, 2],
      [8, 2, 6, 1, 9, 5, 3, 4, 7],
      [3, 7, 4, 6, 8, 2, 9, 1, 5],
      [9, 5, 1, 7, 4, 3, 6, 2, 8],
      [5, 1, 9, 3, 2, 6, 8, 7, 4],
      [2, 4, 8, 9, 5, 7, 1, 3, 6],
      [7, 6, 3, 4, 1, 8, 2, 5, 9],
    ],
  },
  {
    id: "lesson-hard-001",
    title: "進階挑戰題",
    difficulty: "hard",
    puzzle: [
      [1, 0, 0, 0, 0, 7, 0, 9, 0],
      [0, 3, 0, 0, 2, 0, 0, 0, 8],
      [0, 0, 9, 6, 0, 0, 5, 0, 0],
      [0, 0, 5, 3, 0, 0, 9, 0, 0],
      [0, 1, 0, 0, 8, 0, 0, 0, 2],
      [6, 0, 0, 0, 0, 4, 0, 0, 0],
      [3, 0, 0, 0, 0, 0, 0, 1, 0],
      [0, 4, 0, 0, 0, 0, 0, 0, 7],
      [0, 0, 7, 0, 0, 0, 3, 0, 0],
    ],
    solution: [
      [1, 6, 2, 8, 5, 7, 4, 9, 3],
      [5, 3, 4, 1, 2, 9, 6, 7, 8],
      [7, 8, 9, 6, 4, 3, 5, 2, 1],
      [4, 7, 5, 3, 1, 2, 9, 8, 6],
      [9, 1, 3, 5, 8, 6, 7, 4, 2],
      [6, 2, 8, 7, 9, 4, 1, 3, 5],
      [3, 5, 6, 4, 7, 8, 2, 1, 9],
      [2, 4, 1, 9, 3, 5, 8, 6, 7],
      [8, 9, 7, 2, 6, 1, 3, 5, 4],
    ],
  },
];

export const starterPuzzle = sudokuPuzzles[0];

export function getPuzzleByDifficulty(difficulty: Difficulty): SudokuPuzzle {
  return sudokuPuzzles.find((puzzle) => puzzle.difficulty === difficulty) ?? starterPuzzle;
}

export function cloneGrid(grid: SudokuGrid): SudokuGrid {
  return grid.map((row) => [...row]);
}

export function cellKey(row: number, col: number): string {
  return `${row}-${col}`;
}

export function isBoardComplete(grid: SudokuGrid): boolean {
  return grid.every((row) => row.every((value) => value !== 0));
}

export function findWrongCells(grid: SudokuGrid, solution: SudokuGrid): Set<string> {
  const wrongCells = new Set<string>();

  grid.forEach((rowValues, row) => {
    rowValues.forEach((value, col) => {
      if (value !== 0 && value !== solution[row][col]) {
        wrongCells.add(cellKey(row, col));
      }
    });
  });

  return wrongCells;
}

export function isSolved(grid: SudokuGrid, solution: SudokuGrid): boolean {
  return grid.every((rowValues, row) =>
    rowValues.every((value, col) => value === solution[row][col]),
  );
}

export function formatElapsedTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}
