"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  BatteryHigh,
  Bell,
  Briefcase,
  Buildings,
  CalendarBlank,
  CaretDown,
  CaretRight,
  CellSignalHigh,
  Check,
  CheckCircle,
  Clock,
  FilePlus,
  GearSix,
  House,
  IdentificationBadge,
  MagnifyingGlass,
  MapPin,
  NotePencil,
  Paperclip,
  Phone,
  Plus,
  SealCheck,
  ShieldCheck,
  SignOut,
  Storefront,
  User,
  UserList,
  Users,
  WifiHigh,
  X,
  XCircle,
} from "@phosphor-icons/react";

const customers = [
  {
    id: 1,
    name: "河北恒达机械有限公司",
    contact: "李经理",
    city: "石家庄",
    label: "意向客户",
    time: "今天 10:30",
    action: "电话跟进",
    last: "2026-07-18 了解设备选型需求，约本周沟通方案",
    plan: "确认需求细节，发送产品方案及报价",
  },
  {
    id: 2,
    name: "唐山宏远重工有限公司",
    contact: "王总",
    city: "唐山",
    label: "意向客户",
    time: "今天 14:00",
    action: "电话跟进",
    last: "2026-07-19 已完成初步设备需求沟通",
    plan: "核对场地尺寸与交付周期",
  },
  {
    id: 3,
    name: "邯郸鑫隆铸造有限公司",
    contact: "刘经理",
    city: "邯郸",
    label: "潜在客户",
    time: "明天 09:30",
    action: "上门拜访",
    last: "2026-07-17 来电咨询激光切割设备",
    plan: "现场确认生产线情况",
  },
  {
    id: 4,
    name: "保定华工机械制造厂",
    contact: "赵经理",
    city: "保定",
    label: "潜在客户",
    time: "07-23 11:00",
    action: "电话跟进",
    last: "2026-07-16 已发送产品目录",
    plan: "了解内部评估结果",
  },
];

const audits = [
  { id: 11, kind: "客户报备", title: "河北万通装备有限公司", owner: "销售一组 · 张三", time: "10分钟前", tone: "blue" },
  { id: 12, kind: "跟进记录", title: "山东鲁工设备制造有限公司", owner: "销售二组 · 李敏", time: "35分钟前", tone: "orange" },
  { id: 13, kind: "注册申请", title: "王浩 · 138 0013 8002", owner: "申请加入销售团队", time: "今天 09:12", tone: "violet" },
];

function StatusBar() {
  return (
    <div className="status-bar" aria-label="系统状态栏">
      <strong>9:41</strong>
      <div className="status-icons">
        <CellSignalHigh size={18} weight="fill" />
        <WifiHigh size={18} weight="bold" />
        <BatteryHigh size={21} weight="fill" />
      </div>
    </div>
  );
}

function TopBar({ title, subtitle, onBack, right }) {
  return (
    <header className="top-bar">
      <div className="top-bar-main">
        {onBack && (
          <button className="icon-button back-button" onClick={onBack} aria-label="返回">
            <ArrowLeft size={24} weight="bold" />
          </button>
        )}
        <div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      {right}
    </header>
  );
}

function CompanyIcon() {
  return (
    <span className="company-icon" aria-hidden="true">
      <Buildings size={30} weight="duotone" />
    </span>
  );
}

function CustomerRow({ customer, onClick }) {
  return (
    <button className="customer-row" onClick={onClick}>
      <CompanyIcon />
      <span className="customer-copy">
        <strong>{customer.name}</strong>
        <span className="customer-meta">
          <em>{customer.label}</em>
          <span>{customer.contact}</span>
          <span>{customer.city}</span>
        </span>
        <span className="customer-action">
          {customer.action === "上门拜访" ? <MapPin size={15} /> : <Phone size={15} />}
          {customer.action}
        </span>
      </span>
      <span className="row-time">{customer.time}</span>
      <CaretRight className="row-caret" size={18} />
    </button>
  );
}

function SalesHome({ navigate }) {
  return (
    <>
      <div className="screen-scroll home-screen">
        <header className="hero-header">
          <div>
            <h1>上午好，张三</h1>
            <p>销售</p>
          </div>
          <button className="icon-button notification" aria-label="通知">
            <Bell size={26} />
            <span />
          </button>
        </header>

        <section className="queue-heading">
          <div>
            <i />
            <h2>下一步</h2>
            <button>按时间排序 <CaretDown size={14} weight="bold" /></button>
          </div>
          <span className="pending-pill"><Clock size={17} />待跟进 3</span>
        </section>

        <section className="priority-customer">
          <button className="priority-title" onClick={() => navigate("customer-detail", customers[0])}>
            <CompanyIcon />
            <span>
              <strong>{customers[0].name}</strong>
              <small><em>意向客户</em> 李经理　石家庄</small>
            </span>
          </button>
          <div className="priority-time">
            <span><Clock size={20} /> 今天 10:30</span>
            <span><Phone size={20} /> 电话跟进</span>
          </div>
          <dl className="follow-summary">
            <div><dt>上次沟通</dt><dd>{customers[0].last}</dd></div>
            <div><dt>跟进计划</dt><dd>{customers[0].plan}</dd></div>
          </dl>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => navigate("follow", customers[0])}>
              <Phone size={21} weight="bold" />开始跟进
            </button>
            <button className="secondary-button" onClick={() => navigate("report")}>
              <Plus size={21} weight="bold" />新建报备
            </button>
          </div>
        </section>

        <section className="queue-list">
          {customers.slice(1).map((customer) => (
            <CustomerRow key={customer.id} customer={customer} onClick={() => navigate("customer-detail", customer)} />
          ))}
        </section>
      </div>
      <div className="queue-summary">
        <span><CalendarBlank size={21} color="#1d5eff" />今日待办 3</span>
        <span><ShieldCheck size={21} />本周待办 7</span>
      </div>
    </>
  );
}

function AdminHome({ navigate }) {
  return (
    <div className="screen-scroll">
      <header className="hero-header admin-header">
        <div>
          <h1>上午好，陈管理员</h1>
          <p>管理员 · 全局数据权限</p>
        </div>
        <button className="icon-button notification" aria-label="通知"><Bell size={26} /><span /></button>
      </header>
      <section className="admin-focus">
        <p>今日审核</p>
        <div className="admin-count"><strong>9</strong><span>项待处理</span></div>
        <button className="primary-button" onClick={() => navigate("audits")}><SealCheck size={21} />开始审核</button>
      </section>
      <section className="section-block">
        <div className="section-title"><h2>优先处理</h2><button onClick={() => navigate("audits")}>全部 <CaretRight size={15} /></button></div>
        {audits.map((audit) => (
          <button className="audit-row" key={audit.id} onClick={() => navigate("audit-detail", audit)}>
            <span className={`audit-icon ${audit.tone}`}><SealCheck size={22} /></span>
            <span><em>{audit.kind}</em><strong>{audit.title}</strong><small>{audit.owner}</small></span>
            <span className="audit-time">{audit.time}<CaretRight size={16} /></span>
          </button>
        ))}
      </section>
      <section className="admin-shortcuts">
        <button onClick={() => navigate("sales")}><UserList size={25} /><span>销售管理</span></button>
        <button onClick={() => navigate("customers")}><Buildings size={25} /><span>全部客户</span></button>
        <button onClick={() => navigate("dictionary")}><GearSix size={25} /><span>系统配置</span></button>
      </section>
    </div>
  );
}

function CustomersPage({ navigate, role }) {
  const [query, setQuery] = useState("");
  const filtered = customers.filter((item) => item.name.includes(query) || item.contact.includes(query));
  return (
    <div className="screen-scroll page-screen">
      <TopBar title={role === "admin" ? "全部客户" : "客户"} subtitle={role === "admin" ? "组织内 128 位有效客户" : "我的、同组及公海客户"} />
      <label className="search-box"><MagnifyingGlass size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索客户名称或联系人" /></label>
      <div className="filter-row"><button className="active">全部</button><button>意向客户</button><button>潜在客户</button><button>公海</button></div>
      <section className="list-surface">
        {filtered.length ? filtered.map((customer) => <CustomerRow key={customer.id} customer={customer} onClick={() => navigate("customer-detail", customer)} />) : <EmptyState title="没有匹配的客户" />}
      </section>
    </div>
  );
}

function CustomerDetail({ customer, navigate, back, role }) {
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="客户详情" onBack={back} right={<button className="icon-button"><NotePencil size={22} /></button>} />
      <section className="detail-identity">
        <CompanyIcon />
        <div><h2>{customer.name}</h2><p><span>{customer.label}</span>{customer.city} · 机械制造</p></div>
      </section>
      <section className="contact-strip">
        <div><small>联系人</small><strong>{customer.contact}</strong></div>
        <div><small>联系电话</small><strong>138 3116 8899</strong></div>
        <button><Phone size={22} /></button>
      </section>
      <section className="detail-section">
        <h3>最近进展</h3>
        <div className="timeline-item"><i /><div><small>07-18 15:30 · 电话沟通</small><p>{customer.last.replace("2026-07-18 ", "")}</p></div></div>
        <div className="timeline-item future"><i /><div><small>下一步 · {customer.time}</small><p>{customer.plan}</p></div></div>
      </section>
      <section className="detail-section">
        <div className="section-title"><h3>客户资料</h3><button>查看全部 <CaretRight size={15} /></button></div>
        <dl className="detail-grid"><div><dt>企业规模</dt><dd>中型（100–299人）</dd></div><div><dt>所属销售</dt><dd>{role === "admin" ? "张三" : "我"}</dd></div><div><dt>意向产品</dt><dd>激光切割机 3015</dd></div><div><dt>预计金额</dt><dd>¥500,000</dd></div></dl>
      </section>
      <div className="sticky-actions">
        {role === "admin" && <button className="secondary-button" onClick={() => navigate("transfer", customer)}><Users size={20} />转移客户</button>}
        <button className="primary-button" onClick={() => navigate("follow", customer)}><Phone size={20} />添加跟进</button>
      </div>
    </div>
  );
}

function FollowPage({ customer, back, complete }) {
  const [deal, setDeal] = useState(false);
  return (
    <div className="screen-scroll page-screen form-page">
      <TopBar title="记录客户跟进" subtitle={customer.name} onBack={back} />
      <Field label="跟进方式"><div className="segmented"><button className="active">电话</button><button>拜访</button><button>微信</button><button>其他</button></div></Field>
      <Field label="跟进内容" required><textarea defaultValue="已沟通设备选型需求，客户希望本周收到完整方案与报价。" /></Field>
      <Field label="跟进时间" required><input defaultValue="2026-07-21 10:30" /></Field>
      <Field label="下次跟进时间"><input defaultValue="2026-07-24" /></Field>
      <Field label="成交状态"><button className={`switch-row ${deal ? "selected" : ""}`} onClick={() => setDeal(!deal)}><span><Check size={15} />已成交</span><i /></button></Field>
      {deal && <><Field label="成交金额" required><input defaultValue="500000" /></Field><Field label="成交日期" required><input defaultValue="2026-07-21" /></Field></>}
      <button className="primary-button submit-button" onClick={complete}><CheckCircle size={20} />提交跟进记录</button>
    </div>
  );
}

function Field({ label, required, children }) {
  return <label className="field"><span>{label}{required && <b>*</b>}</span>{children}</label>;
}

function ReportPage({ complete }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  if (done) {
    return <SuccessState title="报备已提交" description="管理员审核后会更新客户状态" button="返回工作台" onClick={complete} />;
  }
  return (
    <div className="screen-scroll page-screen form-page report-page">
      <TopBar title="新建客户报备" subtitle={`步骤 ${step}/2`} />
      <div className="stepper"><span className="active" /><span className={step === 2 ? "active" : ""} /></div>
      {step === 1 ? <>
        <Field label="客户名称" required><div className="input-with-icon"><input defaultValue="河北万通装备有限公司" /><MagnifyingGlass size={18} /></div></Field>
        <aside className="similar-note"><Buildings size={18} /><span>发现 2 个相似名称，请确认不是重复客户</span><CaretRight size={16} /></aside>
        <Field label="联系人" required><input defaultValue="王经理" /></Field>
        <Field label="联系电话" required><input defaultValue="13800138008" /></Field>
        <div className="field-pair"><Field label="行业" required><select defaultValue="机械制造"><option>机械制造</option></select></Field><Field label="企业规模" required><select defaultValue="中型"><option>中型</option></select></Field></div>
        <Field label="所属区域" required><input defaultValue="河北省 石家庄市" /></Field>
        <button className="primary-button submit-button" onClick={() => setStep(2)}>下一步：报备信息<CaretRight size={19} /></button>
      </> : <>
        <Field label="意向产品" required><input defaultValue="激光切割机 3015" /></Field>
        <Field label="预计成交金额" required><input defaultValue="500000" /></Field>
        <div className="field-pair"><Field label="预计成交日期" required><input defaultValue="2026-08-21" /></Field><Field label="下次跟进" required><input defaultValue="2026-07-24" /></Field></div>
        <Field label="报备详情"><textarea defaultValue="客户计划升级现有生产线，重点关注切割精度和交付周期。" /></Field>
        <button className="upload-row"><Paperclip size={21} /><span><strong>添加附件</strong><small>营业执照、名片或其他文件</small></span><Plus size={19} /></button>
        <div className="dual-buttons"><button className="secondary-button" onClick={() => setStep(1)}>上一步</button><button className="primary-button" onClick={() => setDone(true)}>提交报备</button></div>
      </>}
    </div>
  );
}

function PoolPage({ navigate, role }) {
  const pool = [
    { ...customers[2], name: "天津中联机电有限公司", city: "天津", label: "公海客户", time: "可领取", action: "90天无跟进" },
    { ...customers[3], name: "沧州启航装备有限公司", city: "沧州", label: "驳回入公海", time: "可报备", action: "信息不完整" },
  ];
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="公海客户" subtitle={role === "admin" ? "查看与分配公共客户" : "发现可领取的客户机会"} />
      <label className="search-box"><MagnifyingGlass size={19} /><input placeholder="搜索客户或区域" /></label>
      <div className="filter-row"><button className="active">全部</button><button>长期未跟进</button><button>驳回入公海</button></div>
      <section className="pool-list">
        {pool.map((item) => <button className="pool-card" key={item.name} onClick={() => navigate("customer-detail", item)}><div><CompanyIcon /><span><strong>{item.name}</strong><small>{item.city} · 机械制造</small></span></div><p>{item.action}</p><span className="pool-cta">{role === "admin" ? "分配销售" : item.time}<CaretRight size={16} /></span></button>)}
      </section>
    </div>
  );
}

function AuditsPage({ navigate }) {
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="审核中心" subtitle="9 项待处理" />
      <div className="filter-row"><button className="active">全部 9</button><button>报备 4</button><button>跟进 3</button><button>注册 2</button></div>
      <section className="list-surface audit-list">
        {audits.concat([{ id: 14, kind: "公海准入", title: "保定华工机械制造厂", owner: "180天无成交", time: "昨天", tone: "green" }]).map((audit) => (
          <button className="audit-row" key={audit.id} onClick={() => navigate("audit-detail", audit)}><span className={`audit-icon ${audit.tone}`}><SealCheck size={22} /></span><span><em>{audit.kind}</em><strong>{audit.title}</strong><small>{audit.owner}</small></span><span className="audit-time">{audit.time}<CaretRight size={16} /></span></button>
        ))}
      </section>
    </div>
  );
}

function AuditDetail({ audit, back, complete }) {
  return (
    <div className="screen-scroll page-screen audit-detail">
      <TopBar title={`${audit.kind}审核`} subtitle={audit.time} onBack={back} />
      <section className="detail-identity"><CompanyIcon /><div><h2>{audit.title}</h2><p><span>待审核</span>{audit.owner}</p></div></section>
      <section className="detail-section"><h3>报备信息</h3><dl className="detail-grid"><div><dt>意向产品</dt><dd>激光切割机 3015</dd></div><div><dt>预计金额</dt><dd>¥500,000</dd></div><div><dt>预计成交</dt><dd>2026-08-21</dd></div><div><dt>下次跟进</dt><dd>2026-07-24</dd></div></dl></section>
      <aside className="similar-warning"><ShieldCheck size={21} /><div><strong>发现 1 个相似客户</strong><p>河北万通机械制造有限公司 · 当前归属李敏</p></div><CaretRight size={17} /></aside>
      <section className="detail-section"><h3>审核备注</h3><textarea placeholder="填写审核意见（选填）" /></section>
      <div className="sticky-actions review-actions"><button className="reject-button" onClick={() => complete("已驳回该申请")}><XCircle size={20} />驳回</button><button className="approve-button" onClick={() => complete("审核已通过")}><CheckCircle size={20} />通过</button></div>
    </div>
  );
}

function SalesPage() {
  const people = ["张三", "李敏", "王浩", "赵倩"];
  return <div className="screen-scroll page-screen"><TopBar title="销售管理" subtitle="24 位有效销售用户" /><label className="search-box"><MagnifyingGlass size={19} /><input placeholder="搜索姓名或手机号" /></label><section className="sales-list">{people.map((name, index) => <button key={name}><span className="avatar">{name.slice(0, 1)}</span><span><strong>{name}</strong><small>{index < 2 ? "销售一组" : "销售二组"} · 正常</small></span><CaretRight size={17} /></button>)}</section></div>;
}

function DictionaryPage() {
  return <div className="screen-scroll page-screen"><TopBar title="系统配置" subtitle="数据字典与用户分组" /><section className="settings-list"><button><span><GearSix size={22} /><strong>行业类别</strong></span><small>7 项</small><CaretRight size={17} /></button><button><span><Buildings size={22} /><strong>企业规模</strong></span><small>4 项</small><CaretRight size={17} /></button><button><span><Phone size={22} /><strong>跟进方式</strong></span><small>5 项</small><CaretRight size={17} /></button><button><span><Users size={22} /><strong>销售分组</strong></span><small>6 个分组</small><CaretRight size={17} /></button></section></div>;
}

function ProfilePage({ role, openAuth }) {
  return <div className="screen-scroll page-screen profile-page"><TopBar title="我的" /><section className="profile-card"><span className="avatar large">{role === "admin" ? "陈" : "张"}</span><div><h2>{role === "admin" ? "陈管理员" : "张三"}</h2><p>{role === "admin" ? "管理员 · 用户中心账户" : "销售一组 · 销售用户"}</p></div><IdentificationBadge size={26} /></section><section className="settings-list"><button><span><ShieldCheck size={22} /><strong>当前权限</strong></span><small>{role === "admin" ? "全局管理" : "销售用户"}</small><CaretRight size={17} /></button><button onClick={openAuth}><span><SignOut size={22} /><strong>退出并选择身份</strong></span><CaretRight size={17} /></button></section><p className="prototype-note">原型模式 · 所有数据均为演示数据</p></div>;
}

function AuthPage({ choose }) {
  return <div className="auth-page"><div className="auth-brand"><span><Briefcase size={29} weight="duotone" /></span><h1>智行 CRM</h1><p>让每一次客户行动更清晰</p></div><div className="auth-options"><button onClick={() => choose("sales")}><User size={26} /><span><strong>销售用户登录</strong><small>使用手机号和密码登录</small></span><CaretRight size={20} /></button><button onClick={() => choose("admin")}><ShieldCheck size={26} /><span><strong>管理员登录</strong><small>使用用户中心管理员账户</small></span><CaretRight size={20} /></button></div><p>Android · iOS 双端原型</p></div>;
}

function EmptyState({ title }) {
  return <div className="empty-state"><Buildings size={40} weight="duotone" /><strong>{title}</strong><span>换个关键词再试试</span></div>;
}

function SuccessState({ title, description, button, onClick }) {
  return <div className="success-state"><span><CheckCircle size={45} weight="fill" /></span><h1>{title}</h1><p>{description}</p><button className="primary-button" onClick={onClick}>{button}</button></div>;
}

function BottomNav({ role, screen, navigate }) {
  const salesItems = [
    ["home", House, "工作台"], ["customers", User, "客户"], ["report", FilePlus, "报备"], ["pool", Storefront, "公海"], ["profile", User, "我的"],
  ];
  const adminItems = [
    ["home", House, "工作台"], ["customers", Buildings, "客户"], ["audits", SealCheck, "审核"], ["sales", UserList, "销售"], ["profile", User, "我的"],
  ];
  return <nav className="bottom-nav">{(role === "sales" ? salesItems : adminItems).map(([key, Icon, label]) => <button key={key} className={screen === key ? "active" : ""} onClick={() => navigate(key)}><Icon size={25} weight={screen === key ? "fill" : "regular"} /><span>{label}</span></button>)}</nav>;
}

export default function App() {
  const [role, setRole] = useState("sales");
  const [screen, setScreen] = useState("home");
  const [payload, setPayload] = useState(null);
  const [history, setHistory] = useState([]);
  const [toast, setToast] = useState("");

  const navigate = (next, data = null) => {
    setHistory((items) => [...items, { screen, payload }]);
    setScreen(next);
    setPayload(data);
  };
  const replace = (next, data = null) => { setScreen(next); setPayload(data); };
  const back = () => {
    const previous = history.at(-1) || { screen: "home", payload: null };
    setHistory((items) => items.slice(0, -1));
    setScreen(previous.screen);
    setPayload(previous.payload);
  };
  const notify = (message, target = "home") => {
    setToast(message);
    replace(target);
    window.setTimeout(() => setToast(""), 2200);
  };
  const rootTabs = useMemo(() => role === "sales" ? ["home", "customers", "report", "pool", "profile"] : ["home", "customers", "audits", "sales", "profile"], [role]);
  const showNav = rootTabs.includes(screen);

  let page;
  if (screen === "auth") page = <AuthPage choose={(nextRole) => { setRole(nextRole); setHistory([]); replace("home"); }} />;
  else if (screen === "home") page = role === "sales" ? <SalesHome navigate={navigate} /> : <AdminHome navigate={navigate} />;
  else if (screen === "customers") page = <CustomersPage navigate={navigate} role={role} />;
  else if (screen === "customer-detail") page = <CustomerDetail customer={payload || customers[0]} navigate={navigate} back={back} role={role} />;
  else if (screen === "follow") page = <FollowPage customer={payload || customers[0]} back={back} complete={() => notify("跟进记录已提交审核")} />;
  else if (screen === "report") page = <ReportPage complete={() => notify("客户报备已提交")} />;
  else if (screen === "pool") page = <PoolPage navigate={navigate} role={role} />;
  else if (screen === "audits") page = <AuditsPage navigate={navigate} />;
  else if (screen === "audit-detail") page = <AuditDetail audit={payload || audits[0]} back={back} complete={(message) => notify(message, "audits")} />;
  else if (screen === "sales") page = <SalesPage />;
  else if (screen === "dictionary") page = <DictionaryPage />;
  else if (screen === "profile") page = <ProfilePage role={role} openAuth={() => navigate("auth")} />;
  else page = <SalesHome navigate={navigate} />;

  return (
    <div className="mobile-prototype">
      <StatusBar />
      <main className={`app-shell ${showNav ? "with-nav" : ""}`}>{page}</main>
      {showNav && <BottomNav role={role} screen={screen} navigate={(next) => { setHistory([]); replace(next); }} />}
      {toast && <div className="toast"><Check size={18} weight="bold" />{toast}</div>}
    </div>
  );
}
