export type SudokuGrid = number[][];

export type SudokuPuzzle = {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  puzzle: SudokuGrid;
  solution: SudokuGrid;
};

export const starterPuzzle: SudokuPuzzle = {
  id: "lesson-001",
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
};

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
