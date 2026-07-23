"use client";

import { useState } from "react";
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
  XCircle,
} from "@phosphor-icons/react";

const customers = [
  {
    id: 1,
    name: "河北恒达机械有限公司",
    contact: "李经理",
    city: "石家庄",
    label: "正常客户",
    status: "normal",
    ownership: "mine",
    owner: "张三",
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
    label: "同组客户",
    status: "normal",
    ownership: "group",
    owner: "李敏",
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
    label: "正常客户",
    status: "normal",
    ownership: "mine",
    owner: "张三",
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
    label: "同组客户",
    status: "normal",
    ownership: "group",
    owner: "李敏",
    time: "07-23 11:00",
    action: "电话跟进",
    last: "2026-07-16 已发送产品目录",
    plan: "了解内部评估结果",
  },
];

const poolCustomers = [
  {
    ...customers[2],
    id: 21,
    name: "天津中联机电有限公司",
    city: "天津",
    label: "公海客户",
    status: "pool",
    ownership: "pool",
    owner: null,
    time: "可领取",
    action: "90天无已审核跟进",
  },
  {
    ...customers[3],
    id: 22,
    name: "沧州启航装备有限公司",
    city: "沧州",
    label: "驳回入公海",
    status: "pool",
    ownership: "pool",
    owner: null,
    time: "可报备",
    action: "驳回原因：信息不完整",
  },
];

const rejectedCustomer = {
  ...customers[0],
  id: 31,
  name: "廊坊华北自动化有限公司",
  label: "已驳回",
  status: "rejected",
  ownership: "mine",
  rejectReason: "营业执照信息与客户名称不一致",
  rejectExpireDate: "2026-08-21",
  canEdit: true,
  canReapply: true,
};

const audits = [
  { id: 11, kind: "客户报备", type: "report", title: "河北万通装备有限公司", owner: "销售一组 · 张三", time: "10分钟前", tone: "blue" },
  { id: 12, kind: "跟进记录", type: "follow", title: "山东鲁工设备制造有限公司", owner: "销售二组 · 李敏", time: "35分钟前", tone: "orange" },
  { id: 13, kind: "注册申请", type: "registration", title: "王浩 · 138 0013 8002", owner: "申请加入销售团队", time: "今天 09:12", tone: "violet" },
  { id: 14, kind: "公海准入", type: "pool", title: "保定华工机械制造厂", owner: "180天无已审核成交", time: "昨天", tone: "green" },
];

const salesPeople = [
  { id: 101, name: "张三", phone: "138 0013 8001", group: "销售一组", status: "正常" },
  { id: 102, name: "李敏", phone: "138 0013 8002", group: "销售一组", status: "正常" },
  { id: 103, name: "赵倩", phone: "138 0013 8003", group: "销售二组", status: "正常" },
  { id: 104, name: "周宇", phone: "138 0013 8004", group: "销售二组", status: "停用" },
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
        {onBack ? (
          <button className="icon-button back-button" onClick={onBack} aria-label="返回">
            <ArrowLeft size={24} weight="bold" />
          </button>
        ) : null}
        <div>
          <h1>{title}</h1>
          {subtitle ? <p>{subtitle}</p> : null}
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
            <p>销售一组 · 销售用户</p>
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
              <small><em>我的客户</em> 李经理　石家庄</small>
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
        <button onClick={() => navigate("stats")}><ShieldCheck size={21} />客户概览</button>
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
        {audits.slice(0, 3).map((audit) => (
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
        <button onClick={() => navigate("report")}><FilePlus size={25} /><span>代销售报备</span></button>
        <button onClick={() => navigate("pool")}><Storefront size={25} /><span>公海管理</span></button>
        <button onClick={() => navigate("dictionary")}><GearSix size={25} /><span>系统配置</span></button>
        <button onClick={() => navigate("stats")}><Briefcase size={25} /><span>经营统计</span></button>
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
      <label className="search-box"><MagnifyingGlass size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索客户名称或联系人" /></label>
      <div className="filter-row"><button className="active">全部</button><button>正常</button><button>公海</button><button>已驳回</button><button>区域</button></div>
      <section className="list-surface">
        {filtered.length ? filtered.map((customer) => <CustomerRow key={customer.id} customer={customer} onClick={() => navigate("customer-detail", customer)} />) : <EmptyState title="没有匹配的客户" />}
      </section>
    </div>
  );
}

function CustomerDetail({ customer, navigate, back, role }) {
  const isPool = customer.status === "pool";
  const isRejected = customer.status === "rejected";
  const canFollow = role === "admin" ? !isPool && !isRejected : customer.ownership === "mine" && customer.status === "normal";
  const canTransfer = !isPool && !isRejected && (role === "admin" || customer.ownership === "mine");
  const ownerLabel = isPool ? "未分配（公海）" : role === "sales" && customer.ownership === "mine" ? "我（张三）" : customer.owner;
  return (
    <div className="screen-scroll page-screen">
      <TopBar
        title="客户详情"
        onBack={back}
        right={isRejected && customer.canEdit ? <button className="icon-button" onClick={() => navigate("rejected-edit", customer)} aria-label="修改被驳回客户"><NotePencil size={22} /></button> : null}
      />
      <section className="detail-identity">
        <CompanyIcon />
        <div><h2>{customer.name}</h2><p><span>{customer.label}</span>{customer.city} · 机械制造</p></div>
      </section>
      {isRejected ? <aside className="rejected-banner"><XCircle size={20} /><div><strong>驳回原因</strong><p>{customer.rejectReason}</p><small>重新申请截止：{customer.rejectExpireDate}</small></div></aside> : null}
      <section className="contact-strip">
        <div><small>联系人</small><strong>{customer.contact}</strong></div>
        <div><small>联系电话</small><strong>138 3116 8899</strong></div>
        <button aria-label="拨打客户电话"><Phone size={22} /></button>
      </section>
      <section className="detail-section">
        <h3>最近进展</h3>
        <div className="timeline-item"><i /><div><small>07-18 15:30 · 已审核电话沟通</small><p>{customer.last.replace("2026-07-18 ", "")}</p></div></div>
        <div className="timeline-item future"><i /><div><small>下一步 · {customer.time}</small><p>{customer.plan}</p></div></div>
      </section>
      <section className="detail-section">
        <div className="section-title"><h3>客户资料</h3><button>查看全部 <CaretRight size={15} /></button></div>
        <dl className="detail-grid">
          <div><dt>企业规模</dt><dd>中型（100–299人）</dd></div>
          <div><dt>所属销售</dt><dd>{ownerLabel}</dd></div>
          <div><dt>意向产品</dt><dd>激光切割机 3015</dd></div>
          <div><dt>预计金额</dt><dd>¥500,000</dd></div>
        </dl>
      </section>
      <section className="detail-section compact-details">
        <button><Paperclip size={20} /><span><strong>客户附件</strong><small>营业执照、名片 · 2 个文件</small></span><CaretRight size={17} /></button>
        <button><Buildings size={20} /><span><strong>关联公司</strong><small>河北恒达自动化科技 · 股权关系</small></span><CaretRight size={17} /></button>
      </section>
      <div className="sticky-actions">
        {isPool && role === "sales" ? <>
          <button className="secondary-button" onClick={() => navigate("report", { mode: "pool", customer })}><FilePlus size={20} />发起报备</button>
          <button className="primary-button" onClick={() => navigate("pool-action", { type: "claim", customer })}><Storefront size={20} />领取客户</button>
        </> : null}
        {isPool && role === "admin" ? <>
          <button className="secondary-button" onClick={() => navigate("report", { mode: "pool", customer })}><FilePlus size={20} />代销售报备</button>
          <button className="primary-button" onClick={() => navigate("transfer", { customer, fromPool: true })}><Users size={20} />分配销售</button>
        </> : null}
        {isRejected ? <>
          <button className="secondary-button" onClick={() => navigate("rejected-edit", customer)}><NotePencil size={20} />修改资料</button>
          <button className="primary-button" onClick={() => navigate("report", { mode: "reapply", customer })}><FilePlus size={20} />再次报备</button>
        </> : null}
        {canTransfer ? <button className="secondary-button" onClick={() => navigate("transfer", { customer })}><Users size={20} />转移客户</button> : null}
        {canFollow ? <button className="primary-button" onClick={() => navigate("follow", customer)}><Phone size={20} />{role === "admin" ? "代销售添加跟进" : "添加跟进"}</button> : null}
        {!isPool && !isRejected && !canFollow && !canTransfer ? <div className="permission-note">同组客户仅可查看，不可跟进或转移</div> : null}
      </div>
    </div>
  );
}

function FollowPage({ customer, role, back, complete }) {
  const [deal, setDeal] = useState(false);
  return (
    <div className="screen-scroll page-screen form-page">
      <TopBar title="记录客户跟进" subtitle={customer.name} onBack={back} />
      {role === "admin" ? <aside className="operator-note"><ShieldCheck size={19} /><span>管理员代操作 · 客户仍归属销售 {customer.owner}</span></aside> : null}
      <Field label="跟进方式"><div className="segmented"><button className="active">电话</button><button>拜访</button><button>微信</button><button>其他</button></div></Field>
      <Field label="跟进内容" required><textarea defaultValue="已沟通设备选型需求，客户希望本周收到完整方案与报价。" /></Field>
      <Field label="跟进时间" required><input defaultValue="2026-07-23 10:30" /></Field>
      <Field label="下次跟进时间"><input defaultValue="2026-07-26" /></Field>
      <Field label="成交状态"><button className={`switch-row ${deal ? "selected" : ""}`} onClick={() => setDeal(!deal)}><span><Check size={15} />已成交</span><i /></button></Field>
      {deal ? <><Field label="成交金额" required><input defaultValue="500000" /></Field><Field label="成交日期" required><input defaultValue="2026-07-23" /></Field></> : null}
      <button className="primary-button submit-button" onClick={complete}><CheckCircle size={20} />提交跟进记录</button>
    </div>
  );
}

function Field({ label, required, children }) {
  return <label className="field"><span>{label}{required ? <b>*</b> : null}</span>{children}</label>;
}

function ReportPage({ role, request, back, complete }) {
  const [step, setStep] = useState(1);
  const mode = request?.mode || "new";
  const existingCustomer = request?.customer;
  const title = mode === "reapply" ? "再次提交客户报备" : mode === "pool" ? "公海客户报备" : "新建客户报备";
  return (
    <div className="screen-scroll page-screen form-page report-page">
      <TopBar title={title} subtitle={`步骤 ${step}/3`} onBack={back} />
      {role === "admin" ? <aside className="operator-note"><ShieldCheck size={19} /><span>管理员代操作，必须选择真实销售用户作为客户归属</span></aside> : null}
      <div className="stepper three"><span className="active" /><span className={step >= 2 ? "active" : ""} /><span className={step === 3 ? "active" : ""} /></div>
      {step === 1 ? <>
        <Field label="客户名称" required><div className="input-with-icon"><input defaultValue={existingCustomer?.name || "河北万通装备有限公司"} readOnly={Boolean(existingCustomer)} /><MagnifyingGlass size={18} /></div></Field>
        {!existingCustomer ? <aside className="similar-note"><Buildings size={18} /><span>发现 2 个相似名称，请确认不是重复客户</span><CaretRight size={16} /></aside> : null}
        <Field label="联系人" required><input defaultValue={existingCustomer?.contact || "王经理"} /></Field>
        <Field label="联系电话" required><input defaultValue="13800138008" /></Field>
        <div className="field-pair"><Field label="行业" required><select defaultValue="机械制造"><option>机械制造</option></select></Field><Field label="企业规模" required><select defaultValue="中型"><option>中型</option></select></Field></div>
        <Field label="所属区域" required><input defaultValue={existingCustomer ? `${existingCustomer.city}市` : "河北省 石家庄市"} /></Field>
        <button className="primary-button submit-button" onClick={() => setStep(2)}>下一步：报备信息<CaretRight size={19} /></button>
      </> : null}
      {step === 2 ? <>
        {role === "admin" ? <Field label="归属销售用户" required><select defaultValue="张三"><option>张三 · 销售一组</option><option>李敏 · 销售一组</option><option>赵倩 · 销售二组</option></select></Field> : null}
        <Field label="意向产品" required><input defaultValue="激光切割机 3015" /></Field>
        <Field label="预计成交金额" required><input defaultValue="500000" /></Field>
        <div className="field-pair"><Field label="预计成交日期" required><input defaultValue="2026-08-21" /></Field><Field label="下次跟进" required><input defaultValue="2026-07-26" /></Field></div>
        <Field label="报备详情"><textarea defaultValue={mode === "reapply" ? "已按驳回意见补充完整客户资料，重新提交审核。" : "客户计划升级现有生产线，重点关注切割精度和交付周期。"} /></Field>
        <button className="upload-row"><Paperclip size={21} /><span><strong>添加附件</strong><small>营业执照、名片或其他文件 · 最大10MB</small></span><Plus size={19} /></button>
        <div className="dual-buttons"><button className="secondary-button" onClick={() => setStep(1)}>上一步</button><button className="primary-button" onClick={() => setStep(3)}>核对并提交</button></div>
      </> : null}
      {step === 3 ? <>
        <section className="confirmation-card">
          <span><CheckCircle size={28} /></span>
          <div><h3>请确认报备信息</h3><p>{existingCustomer?.name || "河北万通装备有限公司"}</p><small>意向产品：激光切割机 3015 · 预计金额 ¥500,000</small>{role === "admin" ? <small>归属销售：张三 · 销售一组</small> : null}</div>
        </section>
        <div className="dual-buttons"><button className="secondary-button" onClick={() => setStep(2)}>返回修改</button><button className="primary-button" onClick={complete}>确认提交</button></div>
      </> : null}
    </div>
  );
}

function ReportsHub({ navigate }) {
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="报备" subtitle="新建、历史与驳回客户" right={<button className="top-action" onClick={() => navigate("report")}><Plus size={18} />新建</button>} />
      <section className="report-summary-cards">
        <button onClick={() => navigate("report")}><FilePlus size={22} /><strong>新建报备</strong><small>录入新客户或公海客户</small></button>
        <button onClick={() => navigate("customer-detail", rejectedCustomer)}><XCircle size={22} /><strong>待修改 1</strong><small>截止 2026-08-21</small></button>
      </section>
      <section className="section-block report-history">
        <div className="section-title"><h2>历史报备</h2><button>筛选 <CaretDown size={14} /></button></div>
        {[
          ["河北万通装备有限公司", "待审核", "2026-07-23"],
          ["邯郸鑫隆铸造有限公司", "已通过", "2026-07-18"],
          ["廊坊华北自动化有限公司", "已驳回", "2026-07-15"],
        ].map(([name, status, date]) => (
          <button className="history-row" key={name} onClick={() => status === "已驳回" ? navigate("customer-detail", rejectedCustomer) : navigate("customer-detail", customers[0])}>
            <span><strong>{name}</strong><small>{date} · 激光切割机 3015</small></span>
            <em className={`status-${status}`}>{status}</em>
            <CaretRight size={16} />
          </button>
        ))}
      </section>
    </div>
  );
}

function PoolPage({ navigate, role, back }) {
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="公海客户" subtitle={role === "admin" ? "查看并分配给真实销售用户" : "领取或重新报备客户机会"} onBack={role === "admin" ? back : undefined} />
      <label className="search-box"><MagnifyingGlass size={19} /><input placeholder="搜索客户或区域" /></label>
      <div className="filter-row"><button className="active">全部</button><button>长期未跟进</button><button>驳回入公海</button></div>
      <section className="pool-list">
        {poolCustomers.map((item) => (
          <button className="pool-card" key={item.id} onClick={() => navigate("customer-detail", item)}>
            <div><CompanyIcon /><span><strong>{item.name}</strong><small>{item.city} · 机械制造</small></span></div>
            <p>{item.action}</p>
            <span className="pool-cta">{role === "admin" ? "查看并分配" : item.time}<CaretRight size={16} /></span>
          </button>
        ))}
      </section>
    </div>
  );
}

function TransferPage({ request, role, back, complete }) {
  const [confirming, setConfirming] = useState(false);
  const customer = request?.customer || customers[0];
  const fromPool = request?.fromPool;
  return (
    <div className="screen-scroll page-screen form-page">
      <TopBar title={fromPool ? "分配公海客户" : "转移客户"} subtitle={customer.name} onBack={back} />
      {role === "admin" ? <aside className="operator-note"><ShieldCheck size={19} /><span>管理员仅作为操作人，客户必须归属有效销售用户</span></aside> : null}
      <Field label="当前归属"><input value={fromPool ? "公海（未分配）" : customer.owner} readOnly /></Field>
      <Field label="目标销售用户" required><select defaultValue="李敏"><option>李敏 · 销售一组</option><option>赵倩 · 销售二组</option></select></Field>
      <Field label="转移原因" required><textarea defaultValue={fromPool ? "公海客户重新分配" : "区域与客户资源调整"} /></Field>
      {!confirming ? <button className="primary-button submit-button" onClick={() => setConfirming(true)}>核对转移信息</button> : (
        <section className="inline-confirm">
          <strong>确认将客户分配给李敏？</strong>
          <p>客户归属变更会记录在转移日志中。</p>
          <div className="dual-buttons"><button className="secondary-button" onClick={() => setConfirming(false)}>取消</button><button className="primary-button" onClick={complete}>确认转移</button></div>
        </section>
      )}
    </div>
  );
}

function PoolActionPage({ request, back, complete }) {
  const customer = request?.customer || poolCustomers[0];
  const [confirming, setConfirming] = useState(false);
  return (
    <div className="screen-scroll page-screen form-page">
      <TopBar title="领取公海客户" subtitle={customer.name} onBack={back} />
      <section className="confirmation-card">
        <Storefront size={30} />
        <div><h3>领取后客户将归属你</h3><p>其他销售可能同时操作，最终结果以服务器响应为准。</p><small>领取成功后才能添加跟进记录。</small></div>
      </section>
      {!confirming ? <button className="primary-button submit-button" onClick={() => setConfirming(true)}>申请领取</button> : (
        <section className="inline-confirm">
          <strong>确认领取该客户？</strong>
          <p>领取成功后将自动刷新客户详情和公海列表。</p>
          <div className="dual-buttons"><button className="secondary-button" onClick={() => setConfirming(false)}>取消</button><button className="primary-button" onClick={complete}>确认领取</button></div>
        </section>
      )}
    </div>
  );
}

function AuditsPage({ navigate }) {
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="审核中心" subtitle="9 项待处理" />
      <div className="filter-row"><button className="active">全部 9</button><button>报备 4</button><button>跟进 3</button><button>注册 2</button><button>公海 1</button></div>
      <section className="list-surface audit-list">
        {audits.map((audit) => (
          <button className="audit-row" key={audit.id} onClick={() => navigate("audit-detail", audit)}>
            <span className={`audit-icon ${audit.tone}`}><SealCheck size={22} /></span>
            <span><em>{audit.kind}</em><strong>{audit.title}</strong><small>{audit.owner}</small></span>
            <span className="audit-time">{audit.time}<CaretRight size={16} /></span>
          </button>
        ))}
      </section>
    </div>
  );
}

function AuditDetail({ audit, back, complete }) {
  const [rejecting, setRejecting] = useState(false);
  const [dataAction, setDataAction] = useState("保留");
  if (audit.type === "registration") {
    return (
      <div className="screen-scroll page-screen audit-detail">
        <TopBar title="销售注册审核" subtitle={audit.time} onBack={back} />
        <section className="profile-card"><span className="avatar large">王</span><div><h2>王浩</h2><p>申请成为 CRM 销售用户</p></div><IdentificationBadge size={26} /></section>
        <section className="detail-section"><h3>申请信息</h3><dl className="detail-grid"><div><dt>手机号</dt><dd>138 0013 8002</dd></div><div><dt>用户名</dt><dd>wanghao</dd></div><div><dt>申请时间</dt><dd>今天 09:12</dd></div><div><dt>状态</dt><dd>待审核</dd></div></dl></section>
        <div className="sticky-actions review-actions"><button className="reject-button" onClick={() => complete("注册申请已驳回")}><XCircle size={20} />驳回</button><button className="approve-button" onClick={() => complete("注册申请已通过")}><CheckCircle size={20} />通过</button></div>
      </div>
    );
  }
  if (audit.type === "pool") {
    return (
      <div className="screen-scroll page-screen audit-detail">
        <TopBar title="公海准入审核" subtitle={audit.time} onBack={back} />
        <section className="detail-identity"><CompanyIcon /><div><h2>{audit.title}</h2><p><span>待处理</span>{audit.owner}</p></div></section>
        <section className="detail-section"><h3>判定依据</h3><dl className="detail-grid"><div><dt>最近有效跟进</dt><dd>2026-01-18</dd></div><div><dt>距今天数</dt><dd>186 天</dd></div><div><dt>所属销售</dt><dd>赵倩</dd></div><div><dt>当前状态</dt><dd>正常</dd></div></dl></section>
        <Field label="处理原因" required><textarea defaultValue="长期无已审核成交，释放客户资源。" /></Field>
        <Field label="延长天数"><select defaultValue="90"><option>30</option><option>60</option><option>90</option></select></Field>
        <div className="sticky-actions review-actions"><button className="reject-button" onClick={() => complete("客户已流入公海")}><Storefront size={20} />流入公海</button><button className="approve-button" onClick={() => complete("已延长跟踪 90 天")}><CalendarBlank size={20} />延长90天</button></div>
      </div>
    );
  }
  return (
    <div className="screen-scroll page-screen audit-detail">
      <TopBar title={`${audit.kind}审核`} subtitle={audit.time} onBack={back} />
      <section className="detail-identity"><CompanyIcon /><div><h2>{audit.title}</h2><p><span>待审核</span>{audit.owner}</p></div></section>
      {audit.type === "report" ? <>
        <section className="detail-section"><h3>报备信息</h3><dl className="detail-grid"><div><dt>意向产品</dt><dd>激光切割机 3015</dd></div><div><dt>预计金额</dt><dd>¥500,000</dd></div><div><dt>预计成交</dt><dd>2026-08-21</dd></div><div><dt>下次跟进</dt><dd>2026-07-26</dd></div></dl></section>
        <aside className="similar-warning"><ShieldCheck size={21} /><div><strong>发现 1 个相似客户</strong><p>河北万通机械制造有限公司 · 当前归属李敏</p></div><CaretRight size={17} /></aside>
      </> : (
        <section className="detail-section"><h3>跟进内容</h3><p className="detail-copy">电话沟通了设备选型与交付周期，客户要求补充完整报价方案。</p><dl className="detail-grid"><div><dt>跟进人</dt><dd>李敏</dd></div><div><dt>跟进方式</dt><dd>电话</dd></div><div><dt>成交状态</dt><dd>已成交</dd></div><div><dt>成交金额</dt><dd>¥500,000</dd></div></dl></section>
      )}
      {!rejecting ? <>
        <section className="detail-section"><h3>审核备注</h3><textarea placeholder="填写审核意见（选填）" /></section>
        <div className="sticky-actions review-actions"><button className="reject-button" onClick={() => setRejecting(true)}><XCircle size={20} />驳回</button><button className="approve-button" onClick={() => complete(audit.type === "follow" ? "跟进审核已通过" : "报备审核已通过")}><CheckCircle size={20} />通过</button></div>
      </> : (
        <section className="reject-panel">
          {audit.type === "report" ? <Field label="驳回后的客户数据处理" required><div className="segmented three">{["保留", "删除", "流入公海"].map((item) => <button key={item} className={dataAction === item ? "active" : ""} onClick={() => setDataAction(item)}>{item}</button>)}</div></Field> : null}
          <Field label="驳回原因" required><textarea defaultValue={audit.type === "report" ? "客户资料需要补充后重新提交。" : "跟进内容无法核实，请补充沟通证据。"} /></Field>
          <p className="consequence-note">{audit.type === "report" ? `确认后客户数据将按“${dataAction}”处理。` : "驳回后该记录不会影响正式客户进展。"}</p>
          <div className="dual-buttons"><button className="secondary-button" onClick={() => setRejecting(false)}>取消</button><button className="reject-button" onClick={() => complete(`${audit.kind}已驳回，客户数据：${dataAction}`)}>确认驳回</button></div>
        </section>
      )}
    </div>
  );
}

function SalesPage({ navigate }) {
  const [tab, setTab] = useState("active");
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="销售管理" subtitle="24 位有效销售用户" />
      <label className="search-box"><MagnifyingGlass size={19} /><input placeholder="搜索姓名或手机号" /></label>
      <div className="filter-row"><button className={tab === "active" ? "active" : ""} onClick={() => setTab("active")}>销售用户</button><button className={tab === "pending" ? "active" : ""} onClick={() => setTab("pending")}>待审核 2</button></div>
      {tab === "active" ? <section className="sales-list">{salesPeople.map((person) => <button key={person.id} onClick={() => navigate("sales-detail", person)}><span className="avatar">{person.name.slice(0, 1)}</span><span><strong>{person.name}</strong><small>{person.group} · {person.status}</small></span><CaretRight size={17} /></button>)}</section> : (
        <section className="sales-list">{audits.filter((item) => item.type === "registration").map((item) => <button key={item.id} onClick={() => navigate("audit-detail", item)}><span className="avatar">王</span><span><strong>王浩</strong><small>138 0013 8002 · 待审核</small></span><CaretRight size={17} /></button>)}</section>
      )}
    </div>
  );
}

function SalesDetail({ person, back, flash }) {
  const [status, setStatus] = useState(person.status);
  const [confirming, setConfirming] = useState(false);
  const toggleStatus = () => {
    const next = status === "正常" ? "停用" : "正常";
    setStatus(next);
    setConfirming(false);
    flash(`销售用户已${next === "正常" ? "启用" : "停用"}`);
  };
  return (
    <div className="screen-scroll page-screen form-page">
      <TopBar title="销售用户详情" subtitle={person.phone} onBack={back} />
      <section className="profile-card"><span className="avatar large">{person.name.slice(0, 1)}</span><div><h2>{person.name}</h2><p>{person.group} · {status}</p></div><IdentificationBadge size={26} /></section>
      <Field label="所属分组"><select defaultValue={person.group} onChange={() => flash("销售分组已更新")}><option>销售一组</option><option>销售二组</option><option>华北大区</option></select></Field>
      <section className="detail-section"><h3>客户数据</h3><dl className="detail-grid"><div><dt>名下客户</dt><dd>18</dd></div><div><dt>本月报备</dt><dd>6</dd></div></dl></section>
      {!confirming ? <button className={status === "正常" ? "danger-outline submit-button" : "primary-button submit-button"} onClick={() => setConfirming(true)}>{status === "正常" ? "停用销售用户" : "启用销售用户"}</button> : (
        <section className="inline-confirm">
          <strong>确认{status === "正常" ? "停用" : "启用"} {person.name}？</strong>
          <p>{status === "正常" ? "停用后该账号无法登录，客户归属不会自动改变。" : "启用后账号可重新登录。"}</p>
          <div className="dual-buttons"><button className="secondary-button" onClick={() => setConfirming(false)}>取消</button><button className="primary-button" onClick={toggleStatus}>确认</button></div>
        </section>
      )}
    </div>
  );
}

function DictionaryPage({ navigate, back }) {
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="系统配置" subtitle="数据字典与销售分组" onBack={back} />
      <section className="settings-list">
        <button onClick={() => navigate("dictionary-detail", { type: "industry", title: "行业类别" })}><span><GearSix size={22} /><strong>行业类别</strong></span><small>7 项</small><CaretRight size={17} /></button>
        <button onClick={() => navigate("dictionary-detail", { type: "scale", title: "企业规模" })}><span><Buildings size={22} /><strong>企业规模</strong></span><small>4 项</small><CaretRight size={17} /></button>
        <button onClick={() => navigate("dictionary-detail", { type: "follow", title: "跟进方式" })}><span><Phone size={22} /><strong>跟进方式</strong></span><small>5 项</small><CaretRight size={17} /></button>
        <button onClick={() => navigate("dictionary-detail", { type: "groups", title: "销售分组" })}><span><Users size={22} /><strong>销售分组</strong></span><small>6 个分组</small><CaretRight size={17} /></button>
      </section>
    </div>
  );
}

function DictionaryDetail({ config, back, flash }) {
  const isGroups = config.type === "groups";
  const [items, setItems] = useState(isGroups ? [
    { id: 1, name: "华北大区", members: 0 },
    { id: 2, name: "销售一组", members: 8 },
    { id: 3, name: "销售二组", members: 6 },
  ] : [
    { id: 1, name: config.type === "scale" ? "小型" : config.type === "follow" ? "电话" : "机械制造", members: 3 },
    { id: 2, name: config.type === "scale" ? "中型" : config.type === "follow" ? "拜访" : "建筑工程", members: 2 },
    { id: 3, name: config.type === "scale" ? "大型" : config.type === "follow" ? "微信" : "食品饮料", members: 0 },
  ]);
  const [draft, setDraft] = useState("");
  const addItem = () => {
    if (!draft.trim()) return;
    setItems((current) => [...current, { id: Date.now(), name: draft.trim(), members: 0 }]);
    setDraft("");
    flash(`${isGroups ? "分组" : "字典项"}已添加`);
  };
  const removeItem = (item) => {
    if (item.members > 0) {
      flash(`${isGroups ? "分组内仍有销售用户" : "该字典项已被业务数据使用"}，无法删除`);
      return;
    }
    setItems((current) => current.filter((candidate) => candidate.id !== item.id));
    flash(`${isGroups ? "分组" : "字典项"}已删除`);
  };
  return (
    <div className="screen-scroll page-screen">
      <TopBar title={config.title} subtitle={isGroups ? "支持层级、排序和成员约束" : "支持新增、修改、排序和删除"} onBack={back} />
      <section className="config-add"><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={`新增${isGroups ? "分组" : "字典项"}名称`} /><button onClick={addItem}><Plus size={18} />添加</button></section>
      <section className="config-list">
        {items.map((item, index) => <article key={item.id}><span className="sort-index">{index + 1}</span><div><strong>{item.name}</strong><small>{isGroups ? `${item.members} 位销售用户` : `字典编码 ${item.id}`}</small></div><button onClick={() => { setItems((current) => current.map((candidate) => candidate.id === item.id ? { ...candidate, name: `${candidate.name}（已更新）` } : candidate)); flash("名称已更新"); }}>编辑</button><button className="delete-link" onClick={() => removeItem(item)}>删除</button></article>)}
      </section>
    </div>
  );
}

function StatsPage({ role, back }) {
  return (
    <div className="screen-scroll page-screen">
      <TopBar title="客户统计概览" subtitle={role === "admin" ? "组织全量数据" : "个人及同组可见范围"} onBack={back} />
      <section className="metric-grid">
        <article><small>有效客户</small><strong>{role === "admin" ? "128" : "34"}</strong><span>较上月 +12%</span></article>
        <article><small>本月新增</small><strong>18</strong><span>已通过 14</span></article>
        <article><small>公海客户</small><strong>26</strong><span>本周新增 4</span></article>
        <article><small>成交金额</small><strong>¥268万</strong><span>本月已审核</span></article>
      </section>
      {role === "admin" ? <section className="section-block ranking-list"><div className="section-title"><h2>销售排行</h2><button>本月 <CaretDown size={14} /></button></div>{salesPeople.slice(0, 3).map((person, index) => <div key={person.id}><span>{index + 1}</span><span><strong>{person.name}</strong><small>{person.group}</small></span><em>¥{[86, 72, 58][index]}万</em></div>)}</section> : null}
    </div>
  );
}

function RejectedEditPage({ customer, back, complete }) {
  return (
    <div className="screen-scroll page-screen form-page">
      <TopBar title="修改被驳回客户" subtitle={`重新申请截止 ${customer.rejectExpireDate}`} onBack={back} />
      <aside className="rejected-banner"><XCircle size={20} /><div><strong>请按驳回意见补充</strong><p>{customer.rejectReason}</p></div></aside>
      <Field label="客户名称" required><input defaultValue={customer.name} /></Field>
      <Field label="联系人" required><input defaultValue={customer.contact} /></Field>
      <Field label="联系电话" required><input defaultValue="13800138008" /></Field>
      <Field label="营业执照名称" required><input defaultValue="廊坊华北自动化有限公司" /></Field>
      <button className="upload-row"><Paperclip size={21} /><span><strong>替换营业执照</strong><small>JPG、PNG、PDF · 最大10MB</small></span><Plus size={19} /></button>
      <button className="primary-button submit-button" onClick={complete}>保存修改</button>
    </div>
  );
}

function ProfilePage({ role, openAuth, navigate }) {
  return (
    <div className="screen-scroll page-screen profile-page">
      <TopBar title="我的" />
      <section className="profile-card"><span className="avatar large">{role === "admin" ? "陈" : "张"}</span><div><h2>{role === "admin" ? "陈管理员" : "张三"}</h2><p>{role === "admin" ? "管理员 · 用户中心账户" : "销售一组 · 销售用户"}</p></div><IdentificationBadge size={26} /></section>
      <section className="settings-list">
        <button><span><ShieldCheck size={22} /><strong>当前权限</strong></span><small>{role === "admin" ? "全局管理" : "销售用户"}</small><CaretRight size={17} /></button>
        <button onClick={() => navigate("stats")}><span><Briefcase size={22} /><strong>客户统计概览</strong></span><CaretRight size={17} /></button>
        <button onClick={openAuth}><span><SignOut size={22} /><strong>退出并选择身份</strong></span><CaretRight size={17} /></button>
      </section>
      <p className="prototype-note">原型模式 · 所有数据均为演示数据</p>
    </div>
  );
}

function AuthPage({ choose }) {
  return (
    <div className="auth-page">
      <div className="auth-brand"><span><Briefcase size={29} weight="duotone" /></span><h1>智行 CRM</h1><p>让每一次客户行动更清晰</p></div>
      <div className="auth-options">
        <button onClick={() => choose("sales")}><User size={26} /><span><strong>销售用户登录</strong><small>CRM 销售账号 · 支持注册申请</small></span><CaretRight size={20} /></button>
        <button onClick={() => choose("admin")}><ShieldCheck size={26} /><span><strong>管理员登录</strong><small>使用用户中心管理员账户</small></span><CaretRight size={20} /></button>
      </div>
      <p>Android · iOS 双端原型</p>
    </div>
  );
}

function LoginPage({ entrance, back, register, login }) {
  const isAdmin = entrance === "admin";
  return (
    <div className="screen-scroll page-screen form-page">
      <TopBar title={isAdmin ? "管理员登录" : "销售用户登录"} subtitle={isAdmin ? "用户中心管理员账户" : "CRM 销售用户账户"} onBack={back} />
      <div className="login-icon">{isAdmin ? <ShieldCheck size={34} /> : <User size={34} />}</div>
      <Field label={isAdmin ? "管理员用户名" : "手机号"} required><input defaultValue={isAdmin ? "admin.chen" : "13800138001"} /></Field>
      <Field label="密码" required><input type="password" defaultValue="Password123" /></Field>
      <button className="primary-button submit-button" onClick={() => login(isAdmin ? "admin" : "sales")}>登录并获取角色</button>
      {!isAdmin ? <button className="text-action" onClick={register}>没有账号？申请成为销售用户</button> : null}
      <p className="auth-note">角色与权限以登录接口返回结果为准</p>
    </div>
  );
}

function RegistrationPage({ back, complete }) {
  return (
    <div className="screen-scroll page-screen form-page">
      <TopBar title="销售用户注册" subtitle="提交后等待管理员审核" onBack={back} />
      <Field label="手机号" required><input defaultValue="13800138008" /></Field>
      <Field label="短信验证码" required><div className="code-field"><input defaultValue="123456" /><button>获取验证码</button></div></Field>
      <Field label="用户名" required><input defaultValue="wanghao" /></Field>
      <Field label="真实姓名"><input defaultValue="王浩" /></Field>
      <Field label="密码" required><input type="password" defaultValue="Password123" /></Field>
      <p className="form-hint">用户名 4–20 位字母数字下划线；密码 6–20 位且包含字母和数字。</p>
      <button className="primary-button submit-button" onClick={complete}>提交注册申请</button>
    </div>
  );
}

function EmptyState({ title }) {
  return <div className="empty-state"><Buildings size={40} weight="duotone" /><strong>{title}</strong><span>换个关键词再试试</span></div>;
}

function SuccessState({ title, description, button, onClick }) {
  return <div className="success-state"><span><CheckCircle size={45} weight="fill" /></span><h1>{title}</h1><p>{description}</p><button className="primary-button" onClick={onClick}>{button}</button></div>;
}

function BottomNav({ role, screen, navigate }) {
  const salesItems = [
    ["home", House, "工作台"], ["customers", User, "客户"], ["reports", FilePlus, "报备"], ["pool", Storefront, "公海"], ["profile", User, "我的"],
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
  const [registrationDone, setRegistrationDone] = useState(false);

  const navigate = (next, data = null) => {
    setHistory((items) => [...items, { screen, payload }]);
    setScreen(next);
    setPayload(data);
  };
  const replace = (next, data = null) => {
    setScreen(next);
    setPayload(data);
  };
  const back = () => {
    const previous = history.at(-1) || { screen: "home", payload: null };
    setHistory((items) => items.slice(0, -1));
    setScreen(previous.screen);
    setPayload(previous.payload);
  };
  const flash = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };
  const notify = (message, target = "home") => {
    flash(message);
    setHistory([]);
    replace(target);
  };
  const rootTabs = role === "sales" ? ["home", "customers", "reports", "pool", "profile"] : ["home", "customers", "audits", "sales", "profile"];
  const showNav = rootTabs.includes(screen);

  let page;
  if (registrationDone) {
    page = <SuccessState title="注册申请已提交" description="管理员审核通过后即可登录 CRM" button="返回登录" onClick={() => { setRegistrationDone(false); setHistory([]); replace("auth"); }} />;
  } else if (screen === "auth") {
    page = <AuthPage choose={(entrance) => navigate("login", { entrance })} />;
  } else if (screen === "login") {
    page = <LoginPage entrance={payload?.entrance || "sales"} back={back} register={() => navigate("register")} login={(nextRole) => { setRole(nextRole); setHistory([]); replace("home"); flash(`已登录为${nextRole === "admin" ? "管理员" : "销售用户"}`); }} />;
  } else if (screen === "register") {
    page = <RegistrationPage back={back} complete={() => setRegistrationDone(true)} />;
  } else if (screen === "home") {
    page = role === "sales" ? <SalesHome navigate={navigate} /> : <AdminHome navigate={navigate} />;
  } else if (screen === "customers") {
    page = <CustomersPage navigate={navigate} role={role} />;
  } else if (screen === "customer-detail") {
    page = <CustomerDetail customer={payload || customers[0]} navigate={navigate} back={back} role={role} />;
  } else if (screen === "follow") {
    page = <FollowPage customer={payload || customers[0]} role={role} back={back} complete={() => notify("跟进记录已提交审核", role === "admin" ? "customers" : "home")} />;
  } else if (screen === "reports") {
    page = <ReportsHub navigate={navigate} />;
  } else if (screen === "report") {
    page = <ReportPage role={role} request={payload} back={back} complete={() => notify(payload?.mode === "reapply" ? "再次报备已提交审核" : "客户报备已提交审核", role === "admin" ? "home" : "reports")} />;
  } else if (screen === "pool") {
    page = <PoolPage navigate={navigate} role={role} back={back} />;
  } else if (screen === "pool-action") {
    page = <PoolActionPage request={payload} back={back} complete={() => notify("客户领取成功，已从公海移除", "customers")} />;
  } else if (screen === "transfer") {
    page = <TransferPage request={payload} role={role} back={back} complete={() => notify(payload?.fromPool ? "公海客户已分配给销售用户" : "客户转移成功", "customers")} />;
  } else if (screen === "audits") {
    page = <AuditsPage navigate={navigate} />;
  } else if (screen === "audit-detail") {
    page = <AuditDetail audit={payload || audits[0]} back={back} complete={(message) => notify(message, "audits")} />;
  } else if (screen === "sales") {
    page = <SalesPage navigate={navigate} />;
  } else if (screen === "sales-detail") {
    page = <SalesDetail person={payload || salesPeople[0]} back={back} flash={flash} />;
  } else if (screen === "dictionary") {
    page = <DictionaryPage navigate={navigate} back={back} />;
  } else if (screen === "dictionary-detail") {
    page = <DictionaryDetail config={payload || { type: "industry", title: "行业类别" }} back={back} flash={flash} />;
  } else if (screen === "stats") {
    page = <StatsPage role={role} back={back} />;
  } else if (screen === "rejected-edit") {
    page = <RejectedEditPage customer={payload || rejectedCustomer} back={back} complete={() => notify("被驳回客户资料已保存", "reports")} />;
  } else if (screen === "profile") {
    page = <ProfilePage role={role} navigate={navigate} openAuth={() => { setHistory([]); replace("auth"); }} />;
  } else {
    page = role === "sales" ? <SalesHome navigate={navigate} /> : <AdminHome navigate={navigate} />;
  }

  return (
    <div className="mobile-prototype">
      <StatusBar />
      <main className={`app-shell ${showNav ? "with-nav" : ""}`}>{page}</main>
      {showNav ? <BottomNav role={role} screen={screen} navigate={(next) => { setHistory([]); replace(next); }} /> : null}
      {toast ? <div className="toast"><Check size={18} weight="bold" />{toast}</div> : null}
    </div>
  );
}
