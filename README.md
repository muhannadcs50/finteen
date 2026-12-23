# Finteen | فينتين

An original Arabic-first, RTL financial-literacy frontend for children aged 7–12. The demo offers a shared virtual economy and nine free interactive reading lessons.

## Run locally

Use Node.js 22 or newer (Node.js 24 was used for this implementation).

```bash
pnpm install
pnpm dev
```

Open http://127.0.0.1:5173. The development server uses a local-only address. To build or serve the compiled application:

```bash
pnpm build
pnpm preview
```

If the package manager is unavailable but dependencies are installed, the equivalent commands are:

```bash
node node_modules/vite/bin/vite.js --host 127.0.0.1
node node_modules/typescript/bin/tsc --noEmit
node node_modules/vite/bin/vite.js build
```

## Demo walkthrough

1. Select **الطالب** to open Sajed's profile with 1,000 virtual EGP and a starter field.
2. Go to **الكورسات**, start the money course, and answer the first lesson.
3. Open **الاستثمار**, buy two CIB shares, and advance one day. Sell one share after the price rises. Advance another day and sell the remaining share at a small loss.
4. Open **مزرعتي**, unlock the additional field, and advance one day. Tap its ready tile or card to collect 35 virtual EGP.
5. Collect the starter field and use the shared cash for another investment.
6. Refresh to see saved balances, holdings, farm assets, and completion progress.
7. Use **الحساب** to switch to Hania's parent profile or reset the entire demo. Hania can browse and complete courses and has no simulation navigation.

## Economic model

All balancing and stock scenarios are centralized in [src/data.ts](src/data.ts). The state transitions and validation are in [src/game.ts](src/game.ts).

- Cash starts at 1,000 virtual EGP and is shared across farm and investment.
- The timeline begins on day 1. Each click of **اليوم التالي** advances exactly one day.
- Starter field: free, 20 per day. Extra field: 200 unlock, 35 per day. Chicken coop: 1,000 unlock, 100 per 2 days. Beehive: 1,800 unlock, 150 per 2 days. Dairy barn: 3,000 unlock, 250 per 3 days. Orchard: 6,000 unlock, 500 per 3 days.
- Unlocking deducts cash and starts production. A finished cycle remains ready until collected; collecting pays once and starts the next cycle. Uncollected cycles do not accumulate.
- Stock scenarios cover 16 educational periods. After the final period, the latest price remains fixed while the farm timeline continues.
- Prices are explicitly fictional examples. Research found historical quotes from licensed services; for example, [StockAnalysis identifies S&P Global Market Intelligence as a provider and notes limits on downloads](https://stockanalysis.com/data-sources/). A verified, reusable historical dataset was not obtained for this local presentation prototype. Only past and present periods appear in charts. Names and tickers are from the Egyptian Exchange's [listed index constituents](https://beta.egx.com.eg/en/market/indices/constituents?index=EGX30_TR): CIB (COMI), Fawry (FWRY), and Telecom Egypt (ETEL).
- Trades are whole-share, immediate virtual transactions with no fees. Cost basis uses weighted average purchase cost. Portfolio P/L combines realized and unrealized results; individual holdings show unrealized results.
- LocalStorage stores the demo role, separate course completions, cash, current day, assets, positions, and trades. The reset action restores both profiles to the initial state.

## Design and assets

The system uses a green, apricot, blue, and gold palette, locally bundled IBM Plex Sans Arabic, recognizable line icons, large rounded touch controls, and gentle feedback. The interaction design draws on short playful lessons and low-friction feedback from [Lingokids](https://lingokids.com/playlearning-curriculum), exploratory self-paced activities from [Khan Academy Kids](https://www.khanacademy.org/kids/download-family), and bite-sized progressive exercises from [Duolingo](https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo/). The app's identity, illustrations and layout are original.

Original image assets were created with OpenAI's built-in image generation tool. They are stored locally in [public/assets](public/assets). The farm map is a pre-rendered landscape and the six objects use independent transparent CSS atlas cells.

| File | Visual prompt concept |
|---|---|
| farm-map.png | Sunny 3D isometric valley with bridge, stream, orchard scenery and six empty plots in two rows |
| farm-assets-v2.png | Six transparent, independent isometric sprites of vegetable fields, chicken coop, beehives, dairy barn, apple orchard |
| money.png | Mint piggy bank, gold coins, wallet, and star on buttery yellow |
| business.png | Toy-like lemonade stall with striped canopy, lemons and cash box on peach |
| invest.png | Blue and green ascending blocks, plant, magnifier and coins on sky blue |
| welcome.png | Friendly Egyptian boy in turquoise overalls with a seedling, coins and piggy bank on transparency |

## MVP boundaries

This is a local presentation prototype. It uses React, TypeScript, Vite and browser state. All lessons are interactive reading activities with illustrations, feedback, and completion tracking. It intentionally excludes video production, real trades, payment processing, login services, backend/database, remote APIs, subscriptions, advertisements, complex 3D engines and production deployment.

## Verification

The TypeScript check and Vite production build passed. Chrome browser testing passed at 320, 390, and 430 CSS-pixel mobile widths and 1280 desktop width. The test exercised both profiles, separate course progress, lesson feedback, successful and invalid trades, gains and losses, direct plot unlocking and harvesting, insufficient farm funds, duplicate harvest prevention, reinvestment from shared cash, reload persistence, demo reset, RTL, image loading, and horizontal overflow. The final browser pass reported zero application console errors and HTTP errors.

The local presentation server was verified at http://127.0.0.1:5174/. The original image prompts are documented in [ARTWORK.md](ARTWORK.md).

