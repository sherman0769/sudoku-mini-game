"use client";

import type { KeyboardEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import { SudokuCell } from "@/components/SudokuCell";
import {
  type Difficulty,
  type SudokuPuzzle,
  cellKey,
  cloneGrid,
  difficultyLabels,
  findWrongCells,
  formatElapsedTime,
  getPuzzleByDifficulty,
  isBoardComplete,
  isSolved,
  starterPuzzle,
} from "@/lib/sudoku";

type SelectedCell = {
  row: number;
  col: number;
};

const numberChoices = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const difficultyChoices: Difficulty[] = ["easy", "medium", "hard"];

export function SudokuBoard() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>(starterPuzzle.difficulty);
  const [currentPuzzle, setCurrentPuzzle] = useState<SudokuPuzzle>(starterPuzzle);
  const [grid, setGrid] = useState(() => cloneGrid(starterPuzzle.puzzle));
  const [selectedCell, setSelectedCell] = useState<SelectedCell | null>(null);
  const [message, setMessage] = useState("點選空格後，用下方數字鍵或鍵盤輸入 1-9。");
  const [checkedErrors, setCheckedErrors] = useState<Set<string>>(() => new Set());
  const [completed, setCompleted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [mistakeCount, setMistakeCount] = useState(0);

  const liveErrors = useMemo(
    () => findWrongCells(grid, currentPuzzle.solution),
    [currentPuzzle.solution, grid],
  );

  const selectedValue = selectedCell ? grid[selectedCell.row][selectedCell.col] : 0;
  const filledCount = grid.flat().filter(Boolean).length;
  const progress = Math.round((filledCount / 81) * 100);

  useEffect(() => {
    if (completed) {
      return;
    }

    const timer = window.setInterval(() => {
      setElapsedSeconds((seconds) => seconds + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [completed, currentPuzzle.id]);

  useEffect(() => {
    if (isSolved(grid, currentPuzzle.solution)) {
      setCompleted(true);
      setMessage("完成正確，恭喜你解開這題數獨！");
      setCheckedErrors(new Set());
    } else if (completed) {
      setCompleted(false);
    }
  }, [completed, currentPuzzle.solution, grid]);

  function isFixedCell(row: number, col: number) {
    return currentPuzzle.puzzle[row][col] !== 0;
  }

  function resetWithPuzzle(puzzle: SudokuPuzzle, nextMessage: string) {
    setCurrentPuzzle(puzzle);
    setGrid(cloneGrid(puzzle.puzzle));
    setSelectedCell(null);
    setCheckedErrors(new Set());
    setCompleted(false);
    setElapsedSeconds(0);
    setMistakeCount(0);
    setMessage(nextMessage);
  }

  function changeDifficulty(difficulty: Difficulty) {
    const puzzle = getPuzzleByDifficulty(difficulty);
    setSelectedDifficulty(difficulty);
    resetWithPuzzle(puzzle, `已切換為${difficultyLabels[difficulty]}題。按空格開始推理。`);
  }

  function selectCell(row: number, col: number) {
    setSelectedCell({ row, col });

    if (isFixedCell(row, col)) {
      setMessage("這是題目給定數字，不能修改。請選擇空格填寫。");
      return;
    }

    setMessage("選好了。輸入 1-9，或按清除本格移除目前數字。");
  }

  function placeNumber(value: number) {
    if (!selectedCell) {
      setMessage("請先點選一個空格。");
      return;
    }

    const { row, col } = selectedCell;

    if (isFixedCell(row, col)) {
      setMessage("固定題目數字不可修改。");
      return;
    }

    const isCorrect = value === currentPuzzle.solution[row][col];

    setGrid((currentGrid) => {
      const nextGrid = cloneGrid(currentGrid);
      nextGrid[row][col] = value;
      return nextGrid;
    });

    if (!isCorrect) {
      setMistakeCount((count) => count + 1);
    }

    setCheckedErrors(new Set());
    setMessage(
      isCorrect
        ? "這格填得正確。繼續觀察同列、同欄與九宮格。"
        : "這格目前不符合答案，錯誤次數已記錄並以紅色提示。",
    );
  }

  function clearSelectedCell() {
    if (!selectedCell) {
      setMessage("請先選擇要清除的格子。");
      return;
    }

    const { row, col } = selectedCell;

    if (isFixedCell(row, col)) {
      setMessage("固定題目數字不可清除。");
      return;
    }

    setGrid((currentGrid) => {
      const nextGrid = cloneGrid(currentGrid);
      nextGrid[row][col] = 0;
      return nextGrid;
    });

    setCheckedErrors(new Set());
    setMessage("已清除本格。你可以重新輸入。");
  }

  function restartGame() {
    resetWithPuzzle(currentPuzzle, "已重新開始本題。從任一空格開始填寫吧。");
  }

  function startNewGame() {
    const puzzle = getPuzzleByDifficulty(selectedDifficulty);
    resetWithPuzzle(puzzle, `已開始新的${difficultyLabels[selectedDifficulty]}數獨。`);
  }

  function checkAnswer() {
    const wrongCells = findWrongCells(grid, currentPuzzle.solution);
    setCheckedErrors(wrongCells);

    if (wrongCells.size > 0) {
      setMessage(`目前有 ${wrongCells.size} 格需要修正，紅色格子是檢查結果。`);
      return;
    }

    if (!isBoardComplete(grid)) {
      setMessage("目前沒有錯誤，但題目還沒填完。繼續完成剩餘空格。");
      return;
    }

    setCompleted(true);
    setMessage("答案完全正確，恭喜完成！");
  }

  function revealAnswer() {
    setGrid(cloneGrid(currentPuzzle.solution));
    setCheckedErrors(new Set());
    setCompleted(true);
    setMessage("已顯示完整答案。可以按新遊戲或重新開始再練習一次。");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (/^[1-9]$/.test(event.key)) {
      placeNumber(Number(event.key));
    }

    if (event.key === "Backspace" || event.key === "Delete" || event.key === "0") {
      clearSelectedCell();
    }
  }

  return (
    <section
      className="grid gap-8 rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur md:grid-cols-[minmax(0,1fr)_22rem] md:p-8"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">
              {difficultyLabels[currentPuzzle.difficulty]} / {currentPuzzle.difficulty}
            </p>
            <h2 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">{currentPuzzle.title}</h2>
          </div>
          <div className="grid grid-cols-3 overflow-hidden rounded-2xl bg-slate-950 text-center text-white shadow-lg shadow-slate-900/15 sm:min-w-80">
            <div className="px-3 py-2">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-400">Time</p>
              <p className="text-lg font-black text-amber-300">{formatElapsedTime(elapsedSeconds)}</p>
            </div>
            <div className="border-x border-white/10 px-3 py-2">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-400">Mistakes</p>
              <p className="text-lg font-black text-rose-300">{mistakeCount}</p>
            </div>
            <div className="px-3 py-2">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-400">Progress</p>
              <p className="text-lg font-black text-emerald-300">{progress}%</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white/75 p-2 shadow-inner shadow-slate-900/5">
          {difficultyChoices.map((difficulty) => (
            <button
              key={difficulty}
              type="button"
              onClick={() => changeDifficulty(difficulty)}
              className={`rounded-xl px-4 py-2 text-sm font-black transition ${selectedDifficulty === difficulty ? "bg-slate-950 text-white shadow-lg shadow-slate-900/20" : "bg-white text-slate-700 hover:bg-emerald-50"}`}
            >
              {difficultyLabels[difficulty]}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border-4 border-slate-900 bg-slate-900 shadow-xl shadow-slate-900/15 animate-rise-in">
          <div className="grid grid-cols-9 bg-slate-900">
            {grid.map((rowValues, row) =>
              rowValues.map((value, col) => {
                const isSelected = selectedCell?.row === row && selectedCell?.col === col;
                const isRelated =
                  Boolean(selectedCell) &&
                  (selectedCell?.row === row ||
                    selectedCell?.col === col ||
                    (Math.floor(selectedCell!.row / 3) === Math.floor(row / 3) &&
                      Math.floor(selectedCell!.col / 3) === Math.floor(col / 3)));
                const isSameNumber = selectedValue !== 0 && value === selectedValue;
                const key = cellKey(row, col);
                const isError = liveErrors.has(key) || checkedErrors.has(key);

                return (
                  <SudokuCell
                    key={key}
                    row={row}
                    col={col}
                    value={value}
                    fixed={isFixedCell(row, col)}
                    selected={isSelected}
                    related={isRelated}
                    sameNumber={isSameNumber}
                    error={isError}
                    onSelect={selectCell}
                  />
                );
              }),
            )}
          </div>
        </div>

        <p className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${completed ? "border-emerald-300 bg-emerald-100 text-emerald-900" : "border-amber-200 bg-amber-50 text-slate-800"}`}>
          {message}
        </p>
      </div>

      <aside className="flex flex-col justify-between gap-6 rounded-[1.5rem] bg-slate-950 p-5 text-white shadow-inner shadow-white/5">
        <div className="space-y-3">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">Number Pad</p>
          <div className="grid grid-cols-3 gap-3">
            {numberChoices.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => placeNumber(value)}
                className="aspect-square rounded-2xl bg-white text-2xl font-black text-slate-950 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-200 active:translate-y-0"
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <button type="button" onClick={clearSelectedCell} className="rounded-2xl border border-white/15 px-4 py-3 font-bold transition hover:bg-white/10">
            清除本格
          </button>
          <button type="button" onClick={restartGame} className="rounded-2xl border border-white/15 px-4 py-3 font-bold transition hover:bg-white/10">
            重新開始
          </button>
          <button type="button" onClick={startNewGame} className="rounded-2xl bg-sky-300 px-4 py-3 font-black text-sky-950 transition hover:bg-sky-200">
            新遊戲
          </button>
          <button type="button" onClick={checkAnswer} className="rounded-2xl bg-emerald-400 px-4 py-3 font-black text-emerald-950 transition hover:bg-emerald-300">
            檢查答案
          </button>
          <button type="button" onClick={revealAnswer} className="rounded-2xl bg-amber-300 px-4 py-3 font-black text-amber-950 transition hover:bg-amber-200">
            顯示答案
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
          <p className="font-bold text-white">教學提示</p>
          <p className="mt-2">切換難度會載入對應題目並重置計時器。錯誤次數只統計玩家填入錯誤數字的次數。</p>
        </div>
      </aside>
    </section>
  );
}
