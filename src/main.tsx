import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, BookOpen, ChartNoAxesCombined, Check, CheckCircle2, ChevronLeft, CircleDollarSign, Clock3, Coins, GraduationCap, Home, Landmark, LockKeyhole, LogOut, Minus, Plus, RefreshCw, Sparkles, Sprout, Sun, UserRound, UsersRound, Wallet, X, TrendingUp, Info, Play, ShoppingBasket, Star, CalendarDays } from 'lucide-react';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import { assets, companies, courses, lessonCount, MARKET_DAYS, type Company, type FarmAsset, type Role, type Lesson } from './data';
import { collectFarm, farmStatus, initialDemo, loadDemo, portfolio, priceAt, purchaseFarm, STORAGE_KEY, trade, type Game, type Result } from './game';
import './styles.css';

type Page = 'home' | 'courses' | 'farm' | 'invest' | 'account';
type Toast = { text: string; ok: boolean };
const fmt = (n: number) => new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 2 }).format(Math.abs(n) < 0.005 ? 0 : n);
const money = (n: number) => fmt(n) + ' ج.م';
const signed = (n: number) => (n > 0 ? '+' : '') + money(n);
const navItems = [
  { id: 'home', label: 'الرئيسية', icon: Home }, { id: 'courses', label: 'الكورسات', icon: BookOpen },
  { id: 'farm', label: 'مزرعتي', icon: Sprout }, { id: 'invest', label: 'الاستثمار', icon: ChartNoAxesCombined },
  { id: 'account', label: 'الحساب', icon: UserRound }
] as const;

function Brand() {
  return <div className="brand"><span className="brand-mark"><Sprout size={27} strokeWidth={2.8}/><span/></span><span className="wordmark" dir="ltr">fin<span>teen</span><i>.</i></span></div>;
}
function Progress({ value, color }: { value: number; color?: string }) { return <div className={'progress ' + (color ?? '')} role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: Math.max(0, Math.min(1, value)) * 100 + '%' }}/></div>; }
function Pill({ children }: { children: React.ReactNode }) { return <span className="pill">{children}</span>; }
function Button({ children, onClick, kind = 'primary', disabled = false }: { children: React.ReactNode; onClick: () => void; kind?: string; disabled?: boolean }) {
  return <button className={'button ' + kind} onClick={onClick} disabled={disabled}>{children}</button>;
}
function AccountSelect({ select }: { select: (role: Role) => void }) {
  return <div className="select-page">
    <header className="select-header"><Brand/><span className="select-label"><span/> عالم صغير لأحلام كبيرة</span></header>
    <main className="select-main">
      <section className="select-copy">
        <span className="eyebrow"><Sparkles size={15}/> مغامرة جديدة تبدأ هنا</span>
        <h1>كبر أحلامك،<br/><em>وتعلّم قيمة المال.</em></h1>
        <p>اكتشف عالم المال والمشروعات والاستثمار بطريقة ممتعة وآمنة، خطوة بخطوة.</p>
        <div className="role-title">من سيبدأ الرحلة اليوم؟</div>
        <div className="roles">
          <button className="role-card student" onClick={() => select('student')}><span className="role-icon"><GraduationCap size={29}/></span><span><strong>الطالب</strong><small>هيا نتعلم ونلعب!</small></span><ChevronLeft size={23}/></button>
          <button className="role-card parent" onClick={() => select('parent')}><span className="role-icon"><UsersRound size={27}/></span><span><strong>ولي الأمر</strong><small>اكتشف الكورسات التعليمية</small></span><ChevronLeft size={23}/></button>
        </div>
        <span className="safe-note"><CheckCircle2 size={16}/> تجربة مجانية · دون تسجيل أو أموال حقيقية</span>
      </section>
      <div className="select-art"><div className="art-orbit one"/><div className="art-orbit two"/><span className="float-deco sparkle"><Star fill="currentColor"/></span><span className="float-deco star"><Sparkles size={37}/></span><img src="/assets/welcome.png" alt="طفل يحمل ابتسامة بجانب عملات ونبتة"/><div className="art-tag"><span className="tag-icon"><Sprout size={24}/></span><div><b>ازرع فكرة.</b><span>واحصد مستقبلك!</span></div></div></div>
    </main>
    <footer className="select-footer"><Brand/><span>صُنع بعناية للمستثمرين الصغار</span></footer>
  </div>;
}
function Header({ role, game, go }: { role: Role; game: Game; go: (p: Page) => void }) {
  return <header className="topbar"><Brand/><div className="top-actions">{role === 'student' && <><div className="day-chip"><Sun size={19}/><span>اليوم {fmt(game.day)}</span></div><button className="wallet" onClick={() => go('invest')} aria-label="المحفظة"><span className="coin"><CircleDollarSign size={22}/></span><span><small>محفظتي</small><b>{money(game.cash)}</b></span></button></>}<button className={'avatar '+role} onClick={() => go('account')} aria-label="الحساب">{role === 'student' ? 'س' : 'هـ'}</button></div></header>;
}
function CourseCard({ course, completed, onStart }: { course: typeof courses[number]; completed: string[]; onStart: () => void }) {
  const count = course.lessons.filter(l => completed.includes(l.id)).length;
  return <article className="course-card"><div className={'course-image '+course.accent}><img src={course.image} alt=""/><span className="course-count"><BookOpen size={14}/> {fmt(course.lessons.length)} دروس</span></div><div className="course-content"><h3>{course.title}</h3><p>{course.description}</p><div className="course-meta"><span><Clock3 size={15}/> {fmt(course.duration)} دقائق</span><span>{fmt(count)}/{fmt(course.lessons.length)} دروس</span></div><Progress value={count / course.lessons.length} color={course.accent}/><Button onClick={onStart} kind={count===3?'secondary':'primary'}>{count === 3 ? 'راجع الكورس' : count ? 'أكمل التعلم' : 'ابدأ الكورس'}<ArrowLeft size={18}/></Button></div></article>;
}
function HomePage({ completed, game, go }: { completed: string[]; game: Game; go: (p: Page) => void }) {
  const ready = assets.filter(a => farmStatus(game, a.id).ready).length;
  return <>
    <div className="page-heading"><div><span className="subheading">مغامرتك المالية</span><h1>أهلًا يا ساجد! <span className="hi-dot"><Sparkles size={24}/></span></h1><p>كل يوم فرصة جديدة تتعلم فيها وتكبر.</p></div><div className="date-display"><CalendarDays size={20}/> اليوم {fmt(game.day)}</div></div>
    <section className="home-hero"><div className="hero-copy"><span className="hero-label"><Star size={16} fill="currentColor"/> أنت بطل رحلتك</span><h2>حان وقت<br/>الأفكار الكبيرة!</h2><p>تعلم مهارات المال، وازرع مشروعك الخاص.</p><Button onClick={() => go('courses')}>هيا نبدأ <ArrowLeft size={19}/></Button></div><img src="/assets/welcome.png" alt="مغامر صغير مع نبتة ومال افتراضي"/></section>
    <div className="section-heading"><div><h2>ماذا تحب أن تفعل؟</h2><p>اختر طريقك، واستمتع بالتجربة.</p></div></div>
    <div className="destination-grid">
      <button className="destination learn" onClick={() => go('courses')}><div className="destination-art"><img src="/assets/money.png" alt=""/></div><div className="destination-copy"><span className="tile-icon"><BookOpen size={23}/></span><h3>اتعلم</h3><p>دروس قصيرة واكتشافات ممتعة</p><span className="destination-link">استكشف الكورسات <ArrowLeft size={18}/></span></div></button>
      <button className="destination farm-dest" onClick={() => go('farm')}><div className="destination-art"><img src="/assets/farm-map.png" alt=""/></div><div className="destination-copy"><span className="tile-icon"><Sprout size={23}/></span><h3>العب واستثمر</h3><p>نمِّ مزرعتك وجرب استثمار أموالك</p><span className="destination-link">اذهب إلى المزرعة <ArrowLeft size={18}/></span></div></button>
    </div>
    <div className="mini-stats"><div><span className="stat-icon amber"><Star size={21}/></span><div><b>{fmt(completed.length)} من {fmt(lessonCount)}</b><small>دروس مكتملة</small></div></div><div><span className="stat-icon green"><Sprout size={22}/></span><div><b>{fmt(Object.keys(game.farms).length)} من {fmt(assets.length)}</b><small>أصول في مزرعتك</small></div></div><div><span className="stat-icon lilac"><ShoppingBasket size={21}/></span><div><b>{fmt(ready)}</b><small>محصول جاهز</small></div></div></div>
  </>;
}
function CoursesPage({ completed, role, open }: { completed: string[]; role: Role; open: (id: string) => void }) {
  return <><div className="page-heading"><div><span className="subheading">نتعلم خطوة بخطوة</span><h1>{role === 'parent' ? 'أهلًا يا هانيا!' : 'كورساتي'}</h1><p>{role==='parent'?'استكشفي محتوى فينتين التعليمي المجاني.':'رحلة صغيرة اليوم، معرفة كبيرة غدًا.'}</p></div></div>
    <div className="learning-banner"><span className="stat-icon amber"><GraduationCap size={34}/></span><div><h3>رحلة التعلم</h3><p>{fmt(completed.length)} من {fmt(lessonCount)} دروس مكتملة</p><Progress value={completed.length/lessonCount} color="yellow"/></div><strong>{fmt(Math.round(completed.length/lessonCount*100))}%</strong></div>
    <div className="section-heading"><div><h2>اختر كورسك</h2><p>ثلاثة عوالم جديدة بانتظارك.</p></div><Pill><Check size={15}/> مجانية</Pill></div>
    <div className="course-grid">{courses.map(course => <CourseCard key={course.id} course={course} completed={completed} onStart={() => open(course.id)}/>)}</div></>;
}
function LessonPage({ course, lesson, completed, chooseLesson, close, finish }: { course: typeof courses[number]; lesson: Lesson; completed: string[]; chooseLesson: (l: string) => void; close: () => void; finish: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const success = selected === lesson.correct;
  const lessonIndex=course.lessons.findIndex(l=>l.id===lesson.id);
  const next=course.lessons[lessonIndex+1];
  return <><button className="back-link" onClick={close}><ArrowRight size={19}/> عودة للكورسات</button><div className="page-heading lesson-heading"><div><span className="subheading">{course.title}</span><h1>{lesson.title}</h1><p>الدرس {fmt(lessonIndex+1)} من {fmt(course.lessons.length)}</p></div><Pill><Clock3 size={15}/> {fmt(Math.round(course.duration/3))} دقائق</Pill></div><div className="lesson-layout"><div className="lesson-main"><section className={'lesson-cover '+course.accent}><img src={course.image} alt={course.title}/><div><BookOpen size={18}/> درس تفاعلي</div></section><section className="paper lesson-paper"><h2>لنتعلم معًا</h2><p>{lesson.text}</p><div className="example"><span className="stat-icon amber"><Sparkles size={22}/></span><div><b>مثال بسيط</b><p>{lesson.example}</p></div></div></section><section className="paper quiz"><span className="subheading"><Star size={16}/> تحدي صغير</span><h2>{lesson.question}</h2><div className="answers">{lesson.options.map((option, i) => <button disabled={success} className={'answer '+(selected===i?(success?'correct':'wrong'):'')} key={i} onClick={() => { setSelected(i); if (i===lesson.correct) finish(); }}><span>{['أ','ب','ج'][i]}</span>{option}{selected===i&&(success?<CheckCircle2 size={23}/>:<X size={22}/>)}</button>)}</div>{selected!==null&&<div className={'feedback '+(success?'good':'retry')} role="status"><b>{success ? 'أحسنت! إجابة رائعة' : 'جرّب مرة أخرى'}</b><p>{success?lesson.explanation:'فكر في المثال السابق واختر إجابة أخرى.'}</p></div>}{(success||completed.includes(lesson.id))&&<Button onClick={()=>next?chooseLesson(next.id):close()}>{next?'الدرس التالي':'العودة إلى الكورسات'} <ArrowLeft size={18}/></Button>}</section></div><aside className="paper lesson-sidebar"><h3>دروس الكورس</h3>{course.lessons.map((l,i)=><button key={l.id} onClick={()=>chooseLesson(l.id)} className={'lesson-step '+(l.id===lesson.id?'active':'')}><span className="step-number">{completed.includes(l.id)?<Check size={18}/>:fmt(i+1)}</span><span>{l.title}</span><ChevronLeft size={17}/></button>)}<Progress value={course.lessons.filter(l=>completed.includes(l.id)).length/course.lessons.length}/></aside></div></>;
}

function FarmSprite({ asset, locked = false }: { asset: FarmAsset; locked?: boolean }) {
  return <span aria-hidden="true" className={'farm-sprite '+(locked?'locked':'')} style={{ backgroundPosition: (asset.col*50)+'% '+(asset.row*100)+'%' }}/>;
}
function DayButton({ next }: { next: () => void }) { return <Button onClick={next} kind="sun-button"><Sun size={21}/> اليوم التالي <ArrowLeft size={17}/></Button>; }
function FarmPage({ game, next, choose, collect, reward }: { game: Game; next: () => void; choose: (a: FarmAsset) => void; collect: (a: FarmAsset) => void; reward: string | null }) {
  const ready = assets.filter(a => farmStatus(game,a.id).ready).length;
  return <><div className="page-heading"><div><span className="subheading"><Sprout size={17}/> مزرعة ساجد · اليوم {fmt(game.day)}</span><h1>مزرعتي الخضراء</h1><p>ازرع، احصد، ووسّع مشروعك.</p></div><DayButton next={next}/></div>
    <div className="farm-toolbar"><div><span className="stat-icon green"><Sprout size={20}/></span><span><small>أصولي</small><b>{fmt(Object.keys(game.farms).length)} / {fmt(assets.length)}</b></span></div><div><span className="stat-icon amber"><ShoppingBasket size={20}/></span><span><small>جاهز للحصاد</small><b>{fmt(ready)}</b></span></div><div><span className="stat-icon lilac"><Coins size={20}/></span><span><small>دخل متاح</small><b>{money(assets.filter(a=>farmStatus(game,a.id).ready).reduce((sum,a)=>sum+a.income,0))}</b></span></div></div>
    <div className="farm-map" aria-label="خريطة المزرعة التفاعلية"><img src="/assets/farm-map.png" className="map-bg" alt="وادي أخضر وست قطع أرض زراعية"/>{assets.map(a=>{const s=farmStatus(game,a.id);return <button key={a.id} className={'farm-plot '+(s.ready?'ready':'')+' '+(s.unlocked?'unlocked':'locked')} style={{left:[24,51,79][a.col]+'%',top:[34,63][a.row]+'%'}} onClick={()=>s.ready?collect(a):choose(a)} aria-label={a.name+'، '+(s.ready?'اجمع المحصول':s.unlocked?'قيد الإنتاج':'فتح مقابل '+money(a.cost))}><FarmSprite asset={a} locked={!s.unlocked}/>{reward===a.id&&<span className="reward-pop">+{fmt(a.income)} <Coins size={16}/></span>}<span className="plot-label">{s.ready?<><Coins size={14}/> احصد!</>:s.unlocked?<><Sprout size={13}/> {a.name}</>:<><LockKeyhole size={13}/> {fmt(a.cost)}</>}</span>{s.unlocked&&<span className="plot-progress"><span style={{width:s.progress*100+'%'}}/></span>}</button>})}</div>
    <div className="farm-hint"><Info size={18}/><span>اضغط على أي أرض لتطويرها، واضغط «اليوم التالي» لتنمو محاصيلك وأسعار الأسهم.</span></div>
    <div className="section-heading"><div><h2>طوّر مشروعك</h2><p>كل أصل ينتج دخلًا في موعده. استثمر بحكمة!</p></div></div><div className="asset-grid">{assets.map(a=>{const s=farmStatus(game,a.id);return <button className="asset-card" key={a.id} onClick={()=>s.ready?collect(a):choose(a)}><span className="asset-art"><FarmSprite asset={a} locked={!s.unlocked}/></span><span className="asset-copy"><b>{a.name}</b><small>+{money(a.income)} / {fmt(a.cycle)} يوم</small>{s.unlocked?<><Progress value={s.progress}/><span className={s.ready?'green-text':'muted'}>{s.ready?'جاهز للحصاد':'قيد الإنتاج'}</span></>:<span className="asset-price"><LockKeyhole size={14}/> {money(a.cost)}</span>}</span><ChevronLeft size={18}/></button>})}</div>
  </>;
}
function Chart({ company, day }: { company: Company; day: number }) {
  const points = company.prices.slice(0, Math.min(MARKET_DAYS, day));
  const min = Math.min(...points)*.92, max = Math.max(...points)*1.08;
  const coords = points.map((p,i)=>[(i/Math.max(points.length-1,1))*258+11, 86-(p-min)/(max-min)*64]);
  const path=coords.map((p,i)=>(i?'L':'M')+p.join(' ')).join(' ');
  const last=coords[coords.length-1];
  const up=points.length===1||points[points.length-1]>=points[points.length-2];
  const color=up?'#30966a':'#c65a55';
  return <svg viewBox="0 0 280 105" className="chart" role="img" aria-label="مخطط السعر حتى اليوم الحالي"><defs><linearGradient id={'fill'+company.id} x1="0" x2="0" y1="0" y2="1"><stop stopColor={color} stopOpacity=".23"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient></defs>{[20,45,70,95].map(y=><line key={y} x1="10" x2="270" y1={y} y2={y} stroke="#e7ebe5" strokeDasharray="4 5"/>)}{points.length>1&&<><path d={path+' L '+last[0]+' 95 L 11 95 Z'} fill={'url(#fill'+company.id+')'}/><path d={path} stroke={color} strokeWidth="3.5" fill="none" strokeLinejoin="round" strokeLinecap="round"/></>}<circle cx={last[0]} cy={last[1]} r="5" fill={color} stroke="white" strokeWidth="2"/></svg>;
}
function InvestPage({game,next,choose,learn}: {game:Game;next:()=>void;choose:(c:Company,a:'buy'|'sell')=>void;learn:()=>void}) {
  const p=portfolio(game);
  return <><div className="page-heading"><div><span className="subheading"><ChartNoAxesCombined size={17}/> البورصة المصرية</span><h1>استثماراتي</h1><p>تعلم كيف تمتلك جزءًا صغيرًا من شركة.</p></div><DayButton next={next}/></div>
    <section className="portfolio-panel"><div className="portfolio-head"><span><Wallet size={20}/> محفظتي الاستثمارية</span><Pill><Sun size={15}/> اليوم {fmt(game.day)}</Pill></div><div className="portfolio-values"><div><small>قيمة المحفظة</small><b>{money(p.value)}</b></div><div><small>نقدك المتاح</small><b>{money(game.cash)}</b></div><div><small>إجمالي الربح / الخسارة</small><b className={p.profit+game.realized<0?'loss':'gain'}>{signed(p.profit+game.realized)}</b><small>{fmt(p.shares)} سهم مملوك</small></div></div></section>
    <div className="market-message"><Info size={20}/><div><b>سوق افتراضي للتعلم فقط</b><p>الأسعار سيناريوهات تعليمية خيالية وليست أسعار السوق الحقيقية. قد تربح أو تخسر.</p></div><button className="text-button" onClick={learn}>تعلم عن المخاطر <ArrowLeft size={15}/></button></div>
    <div className="section-heading"><div><h2>شركات مصرية</h2><p>فترة المحاكاة {fmt(Math.min(game.day, MARKET_DAYS))} من {fmt(MARKET_DAYS)}{game.day>MARKET_DAYS?' · انتهت الأسعار الجديدة':''}</p></div></div>
    <div className="stock-grid">{companies.map(c=>{const price=priceAt(c,game.day),delta=game.day===1?0:price-priceAt(c,game.day-1),pos=game.positions[c.id];return <article className="stock-card" key={c.id}><div className="stock-head"><span className="company-mark" style={{background:c.color}}>{c.short}</span><div><h3>{c.name}</h3><small dir="ltr">{c.id} · EGX</small></div></div><p>{c.description}</p><div className="stock-price"><b>{money(price)}</b><span className={delta<0?'red-text':'green-text'}>{delta>0?'+':''}{fmt(delta)} ج.م</span></div><Chart company={c} day={game.day}/><div className="chart-label"><span>اليوم الأول</span><span>اليوم {fmt(Math.min(game.day,MARKET_DAYS))}</span></div><div className="stock-holding"><span>أسهمك: <b>{fmt(pos?.shares??0)}</b></span><span className={(pos?pos.shares*price-pos.cost:0)<0?'red-text':'green-text'}>{signed(pos?pos.shares*price-pos.cost:0)}</span></div><div className="stock-actions"><Button onClick={()=>choose(c,'buy')}>شراء <Plus size={18}/></Button><Button kind="secondary" onClick={()=>choose(c,'sell')}>بيع <Minus size={18}/></Button></div></article>})}</div>
    <section className="paper history"><h2>سجل المعاملات</h2>{game.trades.length===0?<div className="empty"><Coins size={28}/><p>لا توجد معاملات بعد. جرّب شراء سهم افتراضي.</p></div>:<div className="transaction-list">{game.trades.map(t=><div className="transaction" key={t.id}><span className={'stat-icon '+(t.action==='buy'?'lilac':'green')}>{t.action==='buy'?<Plus size={21}/>:<Minus size={21}/>}</span><div><b>{t.action==='buy'?'شراء':'بيع'} {fmt(t.shares)} سهم · {t.company}</b><small>اليوم {fmt(t.day)} · {money(t.price)} للسهم</small></div><strong className={t.action==='buy'?'muted':'green-text'}>{t.action==='buy'?'-':'+'}{money(t.shares*t.price)}</strong>{t.profit!==undefined&&<small className={t.profit<0?'red-text':'green-text'}>{signed(t.profit)}</small>}</div>)}</div>}</section></>;
}
function Modal({children,title,close}: {children:React.ReactNode;title:string;close:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{const dialog=ref.current;dialog?.showModal();return ()=>dialog?.close();},[]);
  return <dialog ref={ref} className="modal" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===ref.current)close();}}><div className="modal-inner"><button className="close-button" onClick={close} aria-label="إغلاق"><X size={23}/></button><h2>{title}</h2>{children}</div></dialog>;
}
function TradeModal({company,action,game,close,apply}: {company:Company;action:'buy'|'sell';game:Game;close:()=>void;apply:(shares:number)=>Result}) {
  const [quantity,setQuantity]=useState('1');const [error,setError]=useState('');
  const price=priceAt(company,game.day), owned=game.positions[company.id]?.shares??0;
  return <Modal title={(action==='buy'?'شراء أسهم':'بيع أسهم')+' · '+company.name} close={close}><p>سعر السهم اليوم {money(price)}. {action==='buy'?'رصيدك '+money(game.cash):'تمتلك '+fmt(owned)+' سهم.'}</p><label className="quantity-label" htmlFor="quantity">عدد الأسهم</label><div className="quantity-control"><button onClick={()=>setQuantity(String(Math.max(1,Number(quantity)||1)+1))} aria-label="زيادة عدد الأسهم"><Plus/></button><input id="quantity" type="number" min="1" step="1" value={quantity} onChange={e=>{setQuantity(e.target.value);setError('')}}/><button onClick={()=>setQuantity(String(Math.max(1,(Number(quantity)||1)-1)))} aria-label="تقليل عدد الأسهم"><Minus/></button></div><div className="modal-total"><span>الإجمالي</span><b>{money(Math.max(0,Number(quantity)||0)*price)}</b></div>{error&&<div className="feedback retry" role="alert">{error}</div>}<Button onClick={()=>{const result=apply(Number(quantity));if(result.ok)close();else setError(result.message);}}>{action==='buy'?'تأكيد الشراء':'تأكيد البيع'}</Button></Modal>;
}
function AccountPage({role,completed,game,switchRole,reset}: {role:Role;completed:string[];game:Game;switchRole:()=>void;reset:()=>void}) {
  return <><div className="page-heading"><div><span className="subheading">حسابي</span><h1>حساب {role==='student'?'ساجد':'هانيا'}</h1><p>مغامرتك محفوظة على هذا الجهاز.</p></div></div><div className="account-card paper"><span className={'account-avatar '+role}>{role==='student'?'س':'هـ'}</span><h2>{role==='student'?'ساجد':'هانيا'}</h2><Pill>{role==='student'?'طالب':'ولي الأمر'}</Pill><div className="account-progress"><b>تم إكمال {fmt(completed.length)} من {fmt(lessonCount)} دروس</b><Progress value={completed.length/lessonCount}/>{role==='student'&&<p>رصيد المحفظة: {money(game.cash)}</p>}</div><Button onClick={switchRole} kind="secondary"><LogOut size={20}/> تبديل الحساب</Button><Button onClick={reset} kind="danger"><RefreshCw size={19}/> إعادة التجربة من البداية</Button></div></>;
}
function App() {
  const [demo,setDemo]=useState(loadDemo);
  const [page,setPage]=useState<Page>(()=>demo.role==='parent'?'courses':'home');
  const [courseId,setCourseId]=useState<string|null>(null);
  const [lessonId,setLessonId]=useState<string|null>(null);
  const [farmModal,setFarmModal]=useState<FarmAsset|null>(null);
  const [tradeModal,setTradeModal]=useState<{company:Company;action:'buy'|'sell'}|null>(null);
  const [reset,setReset]=useState(false);
  const [toast,setToast]=useState<Toast|null>(null);
  const [reward,setReward]=useState<string|null>(null);
  const timeout=useRef<number|undefined>();
  useEffect(()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(demo));}catch{/* local storage unavailable */}},[demo]);
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[page,lessonId,demo.role]);
  useEffect(()=>()=>window.clearTimeout(timeout.current),[]);
  const role=demo.role,game=demo.game;
  function notify(text:string,ok=true){setToast({text,ok});window.clearTimeout(timeout.current);timeout.current=window.setTimeout(()=>{setToast(null);setReward(null)},3500);}
  function go(p:Page){if(role==='parent'&&p!=='courses'&&p!=='account')return;setPage(p);setCourseId(null);setLessonId(null);}
  function select(r:Role){setDemo(d=>({...d,role:r}));setPage(r==='student'?'home':'courses');setCourseId(null);setLessonId(null);}
  function switchRole(){setDemo(d=>({...d,role:null}));setCourseId(null);setLessonId(null);setToast(null);}
  function apply(result:Result){if(result.ok)setDemo(d=>({...d,game:result.game}));notify(result.message,result.ok);return result;}
  function next(){setDemo(d=>({...d,game:{...d.game,day:d.game.day+1}}));notify('بدأ يوم جديد! تحقق من مزرعتك وأسهمك.');}
  function collect(a:FarmAsset){if(apply(collectFarm(game,a.id)).ok)setReward(a.id);}
  function openCourse(id:string, specific?:string){const course=courses.find(c=>c.id===id)!;setPage('courses');setCourseId(id);setLessonId(specific??course.lessons.find(l=>!demo.completed[role!].includes(l.id))?.id??course.lessons[0].id);}
  function complete(id:string){if(!role)return;setDemo(d=>d.completed[role].includes(id)?d:{...d,completed:{...d.completed,[role]:[...d.completed[role],id]}});}
  if(!role)return <AccountSelect select={select}/>;
  const completed=demo.completed[role];
  const course=courses.find(c=>c.id===courseId);
  const lesson=course?.lessons.find(l=>l.id===lessonId);
  return <div className="app"><Header role={role} game={game} go={go}/><aside className="sidebar"><Brand/><div className="sidebar-profile"><span className={'avatar '+role}>{role==='student'?'س':'هـ'}</span><div><b>أهلًا، {role==='student'?'ساجد':'هانيا'}</b><small>{role==='student'?'مستثمر صغير':'ولي الأمر'}</small></div></div><nav aria-label="القائمة الرئيسية">{navItems.filter(n=>role==='student'||n.id==='courses'||n.id==='account').map(({id,label,icon:Icon})=><button className={'nav-item '+(page===id?'active':'')} key={id} onClick={()=>go(id)}><Icon size={23}/><span>{label}</span>{page===id&&<span className="nav-indicator"/>}</button>)}</nav><div className="sidebar-bottom"><span><Sprout size={18}/> تنمو مع كل خطوة</span><button onClick={switchRole}><LogOut size={19}/> تبديل الحساب</button></div></aside><main className="content">
    {page==='home'&&role==='student'&&<HomePage completed={completed} game={game} go={go}/>}
    {page==='courses'&&(course&&lesson?<LessonPage key={lesson.id} course={course} lesson={lesson} completed={completed} chooseLesson={setLessonId} close={()=>go('courses')} finish={()=>complete(lesson.id)}/>:<CoursesPage role={role} completed={completed} open={openCourse}/>)}
    {page==='farm'&&role==='student'&&<FarmPage game={game} next={next} choose={setFarmModal} collect={collect} reward={reward}/>}
    {page==='invest'&&role==='student'&&<InvestPage game={game} next={next} choose={(company,action)=>setTradeModal({company,action})} learn={()=>openCourse('invest','invest-3')}/>}
    {page==='account'&&<AccountPage role={role} completed={completed} game={game} switchRole={switchRole} reset={()=>setReset(true)}/>}
    <footer className="app-footer">Finteen · عالم مالي افتراضي للتعلّم فقط <Sprout size={14}/></footer>
  </main><nav className="bottom-nav" aria-label="القائمة الرئيسية">{navItems.filter(n=>role==='student'||n.id==='courses'||n.id==='account').map(({id,label,icon:Icon})=><button key={id} className={page===id?'active':''} onClick={()=>go(id)}><Icon size={22}/><span>{label}</span></button>)}</nav>
  {farmModal&&<Modal title={farmModal.name} close={()=>setFarmModal(null)}><div className="modal-asset"><FarmSprite asset={farmModal}/></div><p>{farmModal.description}</p><div className="modal-total"><span>دخل كل {fmt(farmModal.cycle)} يوم</span><b>{money(farmModal.income)}</b></div>{farmStatus(game,farmModal.id).unlocked?<><Progress value={farmStatus(game,farmModal.id).progress}/><p>{farmStatus(game,farmModal.id).ready?'محصولك جاهز!':'تقدم الإنتاج '+fmt(farmStatus(game,farmModal.id).progress*100)+'%'}</p><Button onClick={()=>{collect(farmModal);setFarmModal(null)}} disabled={!farmStatus(game,farmModal.id).ready}>اجمع المحصول</Button></>:<><div className="modal-total"><span>تكلفة الفتح</span><b>{money(farmModal.cost)}</b></div>{game.cash<farmModal.cost&&<div className="feedback retry">رصيدك لا يكفي لفتح هذا الأصل الآن.</div>}<Button onClick={()=>{if(apply(purchaseFarm(game,farmModal.id)).ok)setFarmModal(null);}} disabled={game.cash<farmModal.cost}><LockKeyhole size={18}/> افتح الأصل</Button></>}</Modal>}
  {tradeModal&&<TradeModal company={tradeModal.company} action={tradeModal.action} game={game} close={()=>setTradeModal(null)} apply={shares=>apply(trade(game,tradeModal.company.id,tradeModal.action,shares))}/>}
  {reset&&<Modal title="هل تريد البدء من جديد؟" close={()=>setReset(false)}><p>سيُمسح تقدم الحسابين، وتعود المحفظة والمزرعة إلى أول يوم.</p><Button kind="danger" onClick={()=>{setDemo(initialDemo());setReset(false);setToast(null);setPage('home');}}>نعم، أعد التجربة</Button><Button kind="secondary" onClick={()=>setReset(false)}>إلغاء</Button></Modal>}
  {toast&&<div className={'toast '+(toast.ok?'success':'failure')} role="status">{toast.ok?<CheckCircle2 size={23}/>:<Info size={23}/>}<span>{toast.text}</span><button onClick={()=>setToast(null)} aria-label="إغلاق الإشعار"><X size={18}/></button></div>}
  </div>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);

