type SudokuCellProps = {
  row: number;
  col: number;
  value: number;
  fixed: boolean;
  selected: boolean;
  related: boolean;
  sameNumber: boolean;
  error: boolean;
  onSelect: (row: number, col: number) => void;
};

export function SudokuCell({
  row,
  col,
  value,
  fixed,
  selected,
  related,
  sameNumber,
  error,
  onSelect,
}: SudokuCellProps) {
  const blockBorderRight = col === 2 || col === 5 ? "border-r-4 border-r-slate-900" : "";
  const blockBorderBottom = row === 2 || row === 5 ? "border-b-4 border-b-slate-900" : "";

  const stateStyle = error
    ? "bg-rose-100 text-rose-700 ring-2 ring-rose-500"
    : selected
      ? "bg-amber-200 text-slate-950 ring-2 ring-amber-500"
      : sameNumber
        ? "bg-sky-200 text-sky-950"
        : related
          ? "bg-emerald-50 text-slate-900"
          : fixed
            ? "bg-slate-100 text-slate-950"
            : "bg-white text-slate-700 hover:bg-amber-50";

  return (
    <button
      type="button"
      aria-label={`第 ${row + 1} 列，第 ${col + 1} 欄，${value || "空格"}`}
      onClick={() => onSelect(row, col)}
      className={`aspect-square border border-slate-300 text-lg font-bold outline-none transition duration-150 sm:text-2xl ${blockBorderRight} ${blockBorderBottom} ${stateStyle} ${fixed ? "cursor-default" : "cursor-pointer"}`}
    >
      {value !== 0 ? value : ""}
    </button>
  );
}
