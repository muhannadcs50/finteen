import { assets, companies, MARKET_DAYS, STARTING_CASH, type AssetId, type CompanyId, type Role } from './data';

type Position = { shares: number; cost: number };
export type Trade = { id: number; day: number; company: CompanyId; action: 'buy' | 'sell'; shares: number; price: number; profit?: number };
export type Game = {
  cash: number; day: number; farms: Partial<Record<AssetId, number>>;
  positions: Partial<Record<CompanyId, Position>>; trades: Trade[]; realized: number;
};
export type Demo = { role: Role | null; completed: Record<Role, string[]>; game: Game };
export const STORAGE_KEY = 'finteen-demo-v1';
export const initialDemo = (): Demo => ({
  role: null, completed: { student: [], parent: [] },
  game: { cash: STARTING_CASH, day: 1, farms: { starter: 1 }, positions: {}, trades: [], realized: 0 }
});
export function loadDemo(): Demo {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) { const demo = JSON.parse(saved) as Demo; if (demo.game && demo.completed) return demo; }
  } catch { /* unavailable or damaged local storage */ }
  return initialDemo();
}
export const priceAt = (company: typeof companies[number], day: number) => company.prices[Math.min(Math.max(0, day - 1), MARKET_DAYS - 1)];
export function farmStatus(game: Game, id: AssetId) {
  const asset = assets.find(a => a.id === id)!;
  const last = game.farms[id];
  const unlocked = last !== undefined;
  const elapsed = unlocked ? Math.min(asset.cycle, game.day - last) : 0;
  return { unlocked, ready: unlocked && elapsed >= asset.cycle, progress: elapsed / asset.cycle, elapsed };
}
export type Result = { game: Game; ok: boolean; message: string };
export function purchaseFarm(game: Game, id: AssetId): Result {
  const asset = assets.find(a => a.id === id)!;
  if (game.farms[id] !== undefined) return { game, ok: false, message: 'هذه المزرعة ملكك بالفعل!' };
  if (game.cash < asset.cost) return { game, ok: false, message: 'رصيدك لا يكفي الآن. اجمع المحصول أو ادّخر المزيد.' };
  return { game: { ...game, cash: game.cash - asset.cost, farms: { ...game.farms, [id]: game.day } }, ok: true, message: 'رائع! أضفت ' + asset.name + ' إلى مزرعتك.' };
}
export function collectFarm(game: Game, id: AssetId): Result {
  const asset = assets.find(a => a.id === id)!;
  if (!farmStatus(game, id).ready) return { game, ok: false, message: 'المحصول يحتاج بعض الوقت. اضغط اليوم التالي.' };
  return { game: { ...game, cash: game.cash + asset.income, farms: { ...game.farms, [id]: game.day } }, ok: true, message: 'أحسنت! ربحت ' + asset.income + ' جنيهًا من محصولك.' };
}
export function trade(game: Game, id: CompanyId, action: 'buy' | 'sell', shares: number): Result {
  const company = companies.find(c => c.id === id)!;
  const price = priceAt(company, game.day);
  const amount = price * shares;
  const position = game.positions[id] ?? { shares: 0, cost: 0 };
  if (!Number.isSafeInteger(shares) || shares < 1) return { game, ok: false, message: 'اختر عددًا صحيحًا من الأسهم.' };
  if (action === 'buy' && amount > game.cash) return { game, ok: false, message: 'رصيدك لا يكفي لشراء هذا العدد من الأسهم.' };
  if (action === 'sell' && shares > position.shares) return { game, ok: false, message: 'لا تملك هذا العدد من الأسهم للبيع.' };
  const removedCost = action === 'sell' ? position.cost / position.shares * shares : 0;
  const profit = action === 'sell' ? amount - removedCost : 0;
  const next = action === 'buy' ? { shares: position.shares + shares, cost: position.cost + amount }
    : { shares: position.shares - shares, cost: position.cost - removedCost };
  return {
    ok: true,
    game: { ...game, cash: game.cash + (action === 'buy' ? -amount : amount),
      positions: { ...game.positions, [id]: next }, realized: game.realized + profit,
      trades: [{ id: game.trades.length + 1, day: game.day, company: id, action, shares, price, ...(action === 'sell' ? { profit } : {}) }, ...game.trades] },
    message: action === 'buy' ? 'تم شراء الأسهم. راقب تغير السعر في الأيام القادمة.' : profit < 0 ? 'تم البيع بخسارة. هذا جزء من الاستثمار، جرّب التفكير في المخاطر.' : 'تم البيع، وعاد المال إلى محفظتك.'
  };
}
export function portfolio(game: Game) {
  return companies.reduce((total, company) => {
    const position = game.positions[company.id];
    if (!position) return total;
    const value = position.shares * priceAt(company, game.day);
    return { value: total.value + value, shares: total.shares + position.shares, profit: total.profit + value - position.cost };
  }, { value: 0, shares: 0, profit: 0 });
}
