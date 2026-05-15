import { SudokuBoard } from "@/components/SudokuBoard";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#fef3c7,transparent_28%),linear-gradient(135deg,#f8fafc_0%,#ecfeff_46%,#f0fdf4_100%)] px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="grid gap-6 py-4 md:grid-cols-[1.15fr_0.85fr] md:items-end">
          <div className="animate-fade-slide">
            <p className="text-sm font-black uppercase tracking-[0.32em] text-emerald-700">Sudoku Mini Game</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-[-0.05em] text-slate-950 sm:text-6xl">
              一頁完成的數獨教學小遊戲
            </h1>
          </div>
          <div className="rounded-[1.5rem] border border-slate-200 bg-white/75 p-5 text-sm leading-7 text-slate-700 shadow-xl shadow-slate-900/5 backdrop-blur animate-rise-in">
            <p className="font-bold text-slate-950">玩法</p>
            <p>點選空格，使用下方數字鍵或鍵盤輸入 1-9。固定題目不可修改，錯誤輸入會即時以紅色提示。</p>
          </div>
        </header>

        <SudokuBoard />
      </div>
    </main>
  );
}
