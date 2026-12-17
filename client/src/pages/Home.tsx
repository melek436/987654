import { useMemo, useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowLeftRight, ArrowUpLeft, Bell, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, Clock3, Download, Eye, EyeOff,
  FileClock, Filter, LayoutDashboard, Menu, MoreHorizontal, Search, ShieldCheck,
  SlidersHorizontal, TrendingDown, TrendingUp, Wallet, X, Zap,
} from "lucide-react";

type Section = "overview" | "transactions" | "bets" | "accounts";
type Transaction = { id: string; name: string; type: string; date: string; amount: number; status: string; initials: string; tone: string };
const transactions: Transaction[] = [
  { id: "TX-80491", name: "محمد بن سالم", type: "إيداع محفظة", date: "اليوم، 14:32", amount: 1250, status: "مكتمل", initials: "م س", tone: "mint" },
  { id: "TX-80490", name: "سارة العيادي", type: "رهان رياضي", date: "اليوم، 14:18", amount: -45, status: "مكتمل", initials: "س ع", tone: "violet" },
  { id: "TX-80489", name: "ياسين بن عمر", type: "سحب محفظة", date: "اليوم، 13:56", amount: -320, status: "قيد المراجعة", initials: "ي ع", tone: "amber" },
  { id: "TX-80488", name: "ريم الشابي", type: "ربح رهان", date: "اليوم، 13:41", amount: 182.5, status: "مكتمل", initials: "ر ش", tone: "rose" },
  { id: "TX-80487", name: "أمين القروي", type: "إيداع محفظة", date: "اليوم، 13:09", amount: 80, status: "مكتمل", initials: "أ ق", tone: "blue" },
];
const bets = [
  { id: "BT-19028", user: "سارة العيادي", match: "الترجي الرياضي × النادي الإفريقي", league: "الرابطة التونسية الأولى", selection: "فوز الترجي", odds: "2.10", stake: 45, status: "مفتوح", time: "14:18" },
  { id: "BT-19027", user: "ريم الشابي", match: "النجم الساحلي × اتحاد بن قردان", league: "الرابطة التونسية الأولى", selection: "أكثر من 2.5", odds: "1.82", stake: 100, status: "فائز", time: "13:41" },
  { id: "BT-19026", user: "محمد بن سالم", match: "مانشستر سيتي × أرسنال", league: "الدوري الإنجليزي الممتاز", selection: "الفريقان يسجلان", odds: "1.74", stake: 60, status: "مفتوح", time: "12:55" },
];
const nav: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "نظرة عامة", icon: LayoutDashboard },
  { id: "transactions", label: "المعاملات", icon: ArrowLeftRight },
  { id: "bets", label: "الرهانات الرياضية", icon: Activity },
  { id: "accounts", label: "الحسابات", icon: Wallet },
];
const money = (n: number, digits = 3) => `${n.toLocaleString("fr-TN", { minimumFractionDigits: digits, maximumFractionDigits: digits })} د.ت`;

function BrandMark() {
  return <div className="brand-lockup"><div className="brand-symbol"><span /><span /><i /></div><div><strong>Arou-x</strong><small>منصة الإدارة</small></div></div>;
}
function TrendChart() {
  return <div className="chart-area" aria-label="رسم بياني تجريبي لحركة الرصيد"><div className="chart-y"><span>40k</span><span>30k</span><span>20k</span><span>10k</span></div><svg viewBox="0 0 700 190" preserveAspectRatio="none" role="img" aria-label="ارتفاع تدريجي في الرصيد"><defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#35d0a0" stopOpacity=".2"/><stop offset="100%" stopColor="#35d0a0" stopOpacity="0"/></linearGradient></defs><path d="M0 150 C35 145 42 126 78 132 S123 152 155 116 S206 114 228 102 S274 123 301 93 S350 101 378 72 S424 87 452 81 S488 105 515 65 S565 71 587 52 S630 66 651 36 S680 43 700 20 L700 190 L0 190Z" fill="url(#areaFill)"/><path d="M0 150 C35 145 42 126 78 132 S123 152 155 116 S206 114 228 102 S274 123 301 93 S350 101 378 72 S424 87 452 81 S488 105 515 65 S565 71 587 52 S630 66 651 36 S680 43 700 20" fill="none" stroke="#35d0a0" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke"/><circle cx="651" cy="36" r="5" fill="#35d0a0" stroke="#15211f" strokeWidth="3" vectorEffect="non-scaling-stroke"/></svg><div className="chart-x"><span>01 يونيو</span><span>05 يونيو</span><span>10 يونيو</span><span>15 يونيو</span><span>20 يونيو</span><span>اليوم</span></div></div>;
}
function DemoToast({ message, close }: { message: string; close: () => void }) {
  return <div className="toast" role="status"><span className="toast-icon"><ShieldCheck size={17}/></span><span>{message}</span><button onClick={close} aria-label="إغلاق"><X size={15}/></button></div>;
}
export default function Home() {
  const [section, setSection] = useState<Section>("overview");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("الكل");
  const [hideBalance, setHideBalance] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [selected, setSelected] = useState<Transaction | null>(null);
  const [notice, setNotice] = useState("");
  const [period, setPeriod] = useState("آخر 30 يوماً");
  const title = nav.find((n) => n.id === section)?.label ?? "نظرة عامة";
  const filteredTransactions = useMemo(() => transactions.filter((item) => {
    const matchesSearch = `${item.id} ${item.name} ${item.type}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "الكل" || item.type.includes(filter);
    return matchesSearch && matchesFilter;
  }), [search, filter]);
  const showDemo = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(""), 3000); };
  const exportCsv = () => {
    const rows = [["ID", "الحساب", "النوع", "المبلغ TND", "الحالة"], ...filteredTransactions.map((t) => [t.id, t.name, t.type, t.amount.toFixed(3), t.status])];
    const csv = "\ufeff" + rows.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); link.download = "arou-x-demo-transactions.csv"; link.click(); URL.revokeObjectURL(link.href);
    showDemo("تم تنزيل سجل البيانات التجريبية");
  };
  return <div className="app-shell" dir="rtl">
    <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
      <div className="side-top"><BrandMark/><button className="icon-btn close-nav" onClick={() => setMobileNav(false)} aria-label="إغلاق القائمة"><X size={19}/></button></div>
      <div className="workspace"><span className="workspace-mark">م</span><div><b>مِيزان سبورت</b><small>لوحة الإدارة</small></div><ChevronDown size={15}/></div>
      <div className="side-label">القائمة الرئيسية</div>
      <nav className="main-nav" aria-label="التنقل الرئيسي">{nav.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-item ${section === id ? "active" : ""}`} onClick={() => { setSection(id); setMobileNav(false); }}><Icon size={18} strokeWidth={1.8}/><span>{label}</span>{id === "bets" && <i className="nav-count">12</i>}</button>)}</nav>
      <div className="side-label tools-label">الإدارة</div>
      <button className="nav-item" onClick={() => showDemo("قسم التقارير متاح في نسخة المنصة الكاملة")}><FileClock size={18}/><span>التقارير</span></button>
      <button className="nav-item" onClick={() => showDemo("الإعدادات للعرض فقط في هذه النسخة")}><SlidersHorizontal size={18}/><span>الإعدادات</span></button>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>هل تحتاج إلى مساعدة؟</b><span>فريقنا هنا لمساعدتك</span><button onClick={() => showDemo("مركز المساعدة — بيانات تجريبية")}>مركز المساعدة <ChevronLeft size={14}/></button></div><div className="user-profile"><div className="avatar admin-avatar">ن</div><div className="profile-text"><b>نادر بن يوسف</b><span>مدير النظام</span></div><button className="icon-btn" aria-label="خيارات الحساب" onClick={() => showDemo("حساب تجريبي — غير متصل بنظام المستخدمين")}><MoreHorizontal size={19}/></button></div></div>
    </aside>
    {mobileNav && <button className="nav-scrim" onClick={() => setMobileNav(false)} aria-label="إغلاق القائمة"/>}
    <main className="main-content">
      <header className="topbar"><div className="topbar-start"><button className="icon-btn menu-btn" onClick={() => setMobileNav(true)} aria-label="فتح القائمة"><Menu size={21}/></button><div className="breadcrumbs"><span>الرئيسية</span><ChevronLeft size={13}/><b>{title}</b></div></div><div className="topbar-actions"><label className="global-search"><Search size={17}/><input placeholder="ابحث عن أي شيء..." value={search} onChange={(e) => setSearch(e.target.value)}/><kbd>⌘ K</kbd></label><button className="icon-btn notification-btn" aria-label="الإشعارات" onClick={() => showDemo("لا توجد إشعارات جديدة")}><Bell size={18}/><i/></button><div className="top-divider"/><div className="top-user"><div className="avatar admin-avatar">ن</div><ChevronDown size={14}/></div></div></header>
      <div className="content-wrap">
        <div className="demo-banner"><span className="demo-spark"><Zap size={15} fill="currentColor"/></span><span><b>وضع تجريبي</b> — جميع الأرقام والعمليات المعروضة افتراضية ولا تمثل أموالاً أو معاملات حقيقية.</span><button onClick={() => showDemo("هذه نسخة عرض توضيحي ببيانات مولّدة محلياً فقط.")}>اعرف المزيد <ChevronLeft size={13}/></button></div>
        <section className="page-heading"><div><div className="eyebrow"><span className="live-dot"/> لوحة العمليات <span className="eyebrow-sep">/</span> <span>الخميس، 20 يونيو 2024</span></div><h1>{section === "overview" ? "نظرة عامة على العمليات" : title}</h1><p>{section === "overview" ? "تابع حركة المحافظ والرهانات من مكان واحد." : `استكشف ${title} والبيانات التشغيلية المرتبطة بها.`}</p></div><div className="heading-actions"><button className="button-secondary" onClick={exportCsv}><Download size={16}/> تصدير البيانات</button><button className="button-primary" onClick={() => showDemo("إجراء تجريبي فقط — لا يتم تحويل أي رصيد")}><span>＋</span> إجراء جديد</button></div></section>
        <section className="metrics-grid" aria-label="مؤشرات رئيسية">
          <article className="metric-card balance-card"><div className="metric-top"><span className="metric-label">إجمالي أرصدة المحافظ</span><span className="metric-icon jade-icon"><Wallet size={17}/></span></div><div className="metric-value-row"><strong>{hideBalance ? "••••••••" : "248,590.750"}</strong><span className="currency">د.ت</span><button className="balance-eye" onClick={() => setHideBalance(!hideBalance)} aria-label={hideBalance ? "إظهار الرصيد" : "إخفاء الرصيد"}>{hideBalance ? <Eye size={15}/> : <EyeOff size={15}/>}</button></div><div className="metric-foot"><span className="change positive"><TrendingUp size={14}/> 12.8%</span><span>مقارنة بالشهر الماضي</span></div><div className="balance-glow"/></article>
          <article className="metric-card"><div className="metric-top"><span className="metric-label">إجمالي المعاملات</span><span className="metric-icon blue-icon"><ArrowLeftRight size={17}/></span></div><div className="metric-value-row"><strong>8,642</strong></div><div className="metric-foot"><span className="change positive"><TrendingUp size={14}/> 8.2%</span><span>مقارنة بالشهر الماضي</span></div><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
          <article className="metric-card"><div className="metric-top"><span className="metric-label">رهانات مفتوحة</span><span className="metric-icon violet-icon"><Activity size={17}/></span></div><div className="metric-value-row"><strong>1,284</strong><span className="metric-sub">رهان</span></div><div className="metric-foot"><span className="change positive"><TrendingUp size={14}/> 5.4%</span><span>مقارنة بالأسبوع الماضي</span></div><div className="open-progress"><i/></div></article>
          <article className="metric-card"><div className="metric-top"><span className="metric-label">عمليات قيد المراجعة</span><span className="metric-icon amber-icon"><Clock3 size={17}/></span></div><div className="metric-value-row"><strong>23</strong><span className="metric-sub">عملية</span></div><div className="metric-foot"><span className="change warning">تحتاج إلى متابعة</span><span>منها 8 عمليات سحب</span></div><div className="review-dots"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
        </section>
        <section className="overview-grid">
          <article className="panel chart-panel"><div className="panel-heading"><div><h2>حركة الأرصدة</h2><p>إجمالي الأرصدة عبر الزمن</p></div><button className="select-period" onClick={() => setPeriod(period === "آخر 30 يوماً" ? "آخر 7 أيام" : "آخر 30 يوماً")}>{period}<ChevronDown size={14}/></button></div><div className="chart-legend"><span><i/> رصيد المحافظ</span><small><TrendingUp size={14}/> +12.8% <span>عن الفترة السابقة</span></small></div><TrendChart/></article>
          <article className="panel activity-panel"><div className="panel-heading"><div><h2>النشاط المباشر</h2><p>ملخص حالة المنصة الآن</p></div><button className="more-btn" onClick={() => showDemo("ملخص مباشر تجريبي")} aria-label="المزيد"><MoreHorizontal size={20}/></button></div><div className="activity-status"><span className="status-pulse"/><span>جميع الأنظمة تعمل</span><small>آخر تحديث: الآن</small></div><div className="activity-stats"><div className="activity-stat"><span>المستخدمون النشطون</span><b>1,092 <i className="up-tiny">+4.2%</i></b><div className="avatar-stack"><span>س</span><span>م</span><span>ر</span><span>ع</span><i>+1k</i></div></div><div className="activity-stat"><span>حجم الرهانات اليوم</span><b>18,420.500 <small>د.ت</small></b><div className="activity-bars">{[35,52,42,68,49,80,60,88,69,100,75,87,62,94,76,98,67,83,60,90].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div></div></div><div className="activity-bottom"><span className="pulse-line"><i/></span><span>آخر معاملة قبل ٢ دقيقة</span><span className="activity-live">مباشر</span></div></article>
        </section>
        <section className="panel table-panel"><div className="table-heading"><div><div className="table-title-row"><h2>{section === "bets" ? "الرهانات الأخيرة" : section === "accounts" ? "نشاط الحسابات" : "أحدث المعاملات"}</h2><span className="table-count">{filteredTransactions.length}</span></div><p>{section === "bets" ? "نظرة سريعة على آخر الرهانات المسجلة" : "تابع آخر الحركات المسجلة على المحافظ"}</p></div><div className="table-tools"><label className="table-search"><Search size={15}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث..."/><kbd>/</kbd></label><button className="filter-btn" onClick={() => setFilter(filter === "الكل" ? "إيداع" : filter === "إيداع" ? "سحب" : "الكل")}><Filter size={15}/> تصفية{filter !== "الكل" && <i/>}</button><button className="icon-btn table-more" aria-label="المزيد" onClick={exportCsv}><MoreHorizontal size={18}/></button></div></div>
          {section === "bets" ? <div className="bets-list">{bets.filter((b) => `${b.id} ${b.user} ${b.match}`.includes(search)).map((bet) => <div className="bet-row" key={bet.id}><div className="bet-sport-icon">⚽</div><div className="bet-main"><div className="bet-match">{bet.match}</div><div className="bet-meta">{bet.league} <span>·</span> {bet.time}</div><div className="bet-pick">الاختيار: <b>{bet.selection}</b></div></div><div className="bet-user">{bet.user}<small>{bet.id}</small></div><div className="bet-odds"><small>المعامل</small><b>{bet.odds}</b></div><div className="bet-stake"><small>قيمة الرهان</small><b>{money(bet.stake)}</b></div><span className={`status-pill ${bet.status === "فائز" ? "status-done" : "status-open"}`}><i/>{bet.status}</span></div>)}</div> : <div className="table-scroll"><table><thead><tr><th>الحساب</th><th>نوع المعاملة</th><th>التاريخ والوقت</th><th>المبلغ</th><th>الحالة</th><th aria-label="تفاصيل"/></tr></thead><tbody>{filteredTransactions.map((item) => <tr key={item.id} onClick={() => setSelected(item)}><td><div className="account-cell"><span className={`avatar user-${item.tone}`}>{item.initials}</span><span><b>{item.name}</b><small>{item.id}</small></span></div></td><td><span className="type-cell"><i className={`type-icon ${item.amount > 0 ? "in" : "out"}`}>{item.amount > 0 ? <ArrowDownLeft size={13}/> : <ArrowUpLeft size={13}/>}</i>{item.type}</span></td><td className="date-cell">{item.date}</td><td><b className={`amount ${item.amount > 0 ? "amount-in" : "amount-out"}`}>{item.amount > 0 ? "+" : "−"}{money(Math.abs(item.amount))}</b></td><td><span className={`status-pill ${item.status === "مكتمل" ? "status-done" : "status-review"}`}><i/>{item.status}</span></td><td><button className="row-open" onClick={(e) => { e.stopPropagation(); setSelected(item); }} aria-label="عرض التفاصيل"><ChevronLeft size={16}/></button></td></tr>)}</tbody></table>{filteredTransactions.length === 0 && <div className="empty-state">لا توجد نتائج مطابقة لبحثك</div>}</div>}
          <div className="table-footer"><span>عرض <b>{Math.min(filteredTransactions.length,5)}</b> من <b>{filteredTransactions.length}</b> سجلات تجريبية</span><div className="pagination"><button disabled aria-label="السابق"><ChevronRight size={15}/></button><button className="page-active">1</button><button onClick={() => showDemo("لا توجد صفحات إضافية في البيانات التجريبية")} aria-label="الصفحة 2">2</button><button onClick={() => showDemo("لا توجد صفحات إضافية في البيانات التجريبية")} aria-label="التالي"><ChevronLeft size={15}/></button></div></div>
        </section>
        <footer className="page-footer"><span>© 2024 Arou-x — نسخة توضيحية</span><span><i/> البيانات المعروضة افتراضية بالكامل</span><button onClick={() => showDemo("نسخة عرض فقط — لم يتم الاتصال بأي خدمة مالية")}>الخصوصية والأمان <ShieldCheck size={13}/></button></footer>
      </div>
    </main>
    {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-label="تفاصيل المعاملة" onClick={(e) => e.stopPropagation()}><div className="modal-head"><div><span className="modal-kicker">تفاصيل المعاملة التجريبية</span><h2>{selected.id}</h2></div><button className="icon-btn" onClick={() => setSelected(null)} aria-label="إغلاق"><X size={18}/></button></div><div className="modal-amount">{selected.amount > 0 ? "+" : "−"}{money(Math.abs(selected.amount))}</div><div className="detail-list"><div><span>الحساب</span><b>{selected.name}</b></div><div><span>نوع العملية</span><b>{selected.type}</b></div><div><span>التاريخ</span><b>{selected.date}</b></div><div><span>الحالة</span><b>{selected.status}</b></div><div><span>المرجع</span><b>{selected.id}</b></div></div><div className="modal-note"><ShieldCheck size={16}/> سجل توضيحي — لا يشير إلى حركة أموال حقيقية.</div><button className="button-secondary modal-close" onClick={() => setSelected(null)}>إغلاق التفاصيل</button></section></div>}
    {notice && <DemoToast message={notice} close={() => setNotice("")}/>}
  </div>;
}
