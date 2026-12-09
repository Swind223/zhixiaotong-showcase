<script setup>
import { nextTick, onMounted, ref } from 'vue'

const sheetIds = ['tech-architecture', 'tech-intelligence', 'tech-delivery']
const activeSheet = ref(sheetIds[0])

const scrollToSheet = (id, behavior = 'smooth') => {
  const target = document.getElementById(id)
  if (!target) return
  const offset = window.matchMedia('(max-width: 760px)').matches ? 126 : 136
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - offset,
    behavior,
  })
}

const goToSheet = async (id) => {
  if (!sheetIds.includes(id)) return
  activeSheet.value = id
  await nextTick()
  scrollToSheet(id)
  history.replaceState(null, '', `#${id}`)
}

onMounted(async () => {
  const initialSheet = window.location.hash.replace('#', '')
  if (!sheetIds.includes(initialSheet)) return
  activeSheet.value = initialSheet
  await nextTick()
  requestAnimationFrame(() => scrollToSheet(initialSheet, 'auto'))
})
</script>

<template>
  <section id="tech" class="dossier">
    <div class="dossier-bg" aria-hidden="true">
      <span class="dossier-word">DOSSIER</span>
      <div class="dossier-grid"></div>
    </div>

    <div class="container">
      <header class="dossier-head dossier-head--compact" v-reveal>
        <div class="section-kicker">
          <span class="section-num">05</span>
          <span class="section-kicker__line"></span>
          <span>TECHNICAL DOSSIER · 03 PAGES</span>
        </div>

        <div class="dossier-head__compact">
          <div>
            <p class="overline">ENGINEERING NOTES / 工程笔记</p>
            <h2 class="dossier-title">技术档案 <em>/ Technical Dossier</em></h2>
            <p class="dossier-subtitle">技术不是附录，而是产品的一部分。</p>
          </div>
          <div class="dossier-head__aside">
            <p>
              应用架构、检索增强与工程交付，共三页。桌面端与手机端均只展示当前页，通过上方目录切换。
            </p>
            <span class="dossier-page-count">03 PAGES / ONE PROJECT</span>
          </div>
        </div>
      </header>

      <nav class="dossier-index" aria-label="技术档案目录" v-reveal>
        <a
          href="#tech-architecture"
          :class="{ 'is-active': activeSheet === 'tech-architecture' }"
          :aria-current="activeSheet === 'tech-architecture' ? 'page' : undefined"
          @click.prevent="goToSheet('tech-architecture')"
        >
          <span>05.1</span>
          <strong>应用架构</strong>
          <em>ARCHITECTURE</em>
          <i aria-hidden="true">↓</i>
        </a>
        <a
          href="#tech-intelligence"
          :class="{ 'is-active': activeSheet === 'tech-intelligence' }"
          :aria-current="activeSheet === 'tech-intelligence' ? 'page' : undefined"
          @click.prevent="goToSheet('tech-intelligence')"
        >
          <span>05.2</span>
          <strong>智能链路</strong>
          <em>RETRIEVAL &amp; AI</em>
          <i aria-hidden="true">↓</i>
        </a>
        <a
          href="#tech-delivery"
          :class="{ 'is-active': activeSheet === 'tech-delivery' }"
          :aria-current="activeSheet === 'tech-delivery' ? 'page' : undefined"
          @click.prevent="goToSheet('tech-delivery')"
        >
          <span>05.3</span>
          <strong>工程交付</strong>
          <em>DELIVERY</em>
          <i aria-hidden="true">↓</i>
        </a>
      </nav>

      <!-- 05.1 Architecture -->
      <article
        id="tech-architecture"
        class="tsheet tsheet--architecture"
        :class="{ 'is-active': activeSheet === 'tech-architecture' }"
      >
        <header class="tsheet__head">
          <span class="tsheet__num">05.1</span>
          <div class="tsheet__title">
            <span>APPLICATION ARCHITECTURE</span>
            <h3>Local-first 的端侧分层<br /><em>与数据契约</em></h3>
          </div>
          <div class="tsheet__stamp">
            <span>UNI-APP</span>
            <span>VUE 3</span>
            <span>ANDROID</span>
          </div>
        </header>

        <div class="tsheet__lead-row">
          <p>
            应用端以经典 uni-app + Vue 3 构建，运行于 Android App 容器。页面、领域逻辑与持久化仓库保持单向依赖：UI 派发命令，领域层校验并计算变更，仓库以版本化域快照提交，写后读校验成功后才向视图发布状态。
          </p>
          <dl class="spec-table">
            <div><dt>RUNTIME</dt><dd>uni-app / Vue 3 / JavaScript</dd></div>
            <div><dt>ANDROID</dt><dd>targetSdk 36 · minSdk 21</dd></div>
            <div><dt>STATE</dt><dd>reactive state · custom tabbar</dd></div>
            <div><dt>STORAGE</dt><dd>uni storage · per-domain snapshot</dd></div>
            <div><dt>ROUTING</dt><dd>pages.json · switchTab / navigateTo</dd></div>
            <div><dt>DEVICE</dt><dd>OPPO PDHM00 · Android 13 / API 33</dd></div>
          </dl>
        </div>

        <div class="arch-board">
          <div class="arch-board__bar">
            <span>ARCHITECTURE MAP / 分层与依赖方向</span>
            <span>FIG. 05.1</span>
          </div>

          <div class="arch-stack">
            <div class="arch-node arch-node--view">
              <div class="arch-node__label">
                <span>01</span>
                <strong>VIEW LAYER</strong>
                <em>表现层</em>
              </div>
              <div class="arch-node__body">
                <i>Vue 3 SFC</i><i>pages.json</i><i>Custom Tabbar</i><i>onBackPress</i>
              </div>
              <small>COMMAND / EVENT</small>
            </div>
            <div class="arch-arrow"><span>↓</span> 单向数据流 / 命令派发</div>
            <div class="arch-node arch-node--domain">
              <div class="arch-node__label">
                <span>02</span>
                <strong>DOMAIN LAYER</strong>
                <em>领域层</em>
              </div>
              <div class="arch-node__body">
                <i>Schedule Rules</i><i>Interval Check</i><i>Selectors</i><i>Pure Functions</i>
              </div>
              <small>VALIDATE / COMPUTE</small>
            </div>
            <div class="arch-arrow"><span>↓</span> 快照提交 / 写后读校验</div>
            <div class="arch-node arch-node--store">
              <div class="arch-node__label">
                <span>03</span>
                <strong>REPOSITORY</strong>
                <em>仓库层</em>
              </div>
              <div class="arch-node__body">
                <i>schemaVersion</i><i>revision</i><i>.backup</i><i>requestId</i>
              </div>
              <small>COMMIT / RECOVER</small>
            </div>
            <div class="arch-arrow"><span>↓</span> 同步读写 / 命名空间隔离</div>
            <div class="arch-split">
              <div class="arch-node arch-node--branch">
                <div class="arch-node__label">
                  <span>04A</span>
                  <strong>LOCAL STORAGE</strong>
                  <em>域快照</em>
                </div>
                <code>zxt.android.v1.guest.*</code>
              </div>
              <div class="arch-node arch-node--branch">
                <div class="arch-node__label">
                  <span>04B</span>
                  <strong>NATIVE BRIDGE</strong>
                  <em>原生桥</em>
                </div>
                <code>WebView + AMap Maps / Geolocation</code>
              </div>
            </div>
          </div>
        </div>

        <div class="tsheet__notes">
          <article>
            <span>ROUTING / 01</span>
            <h4>路由与返回栈</h4>
            <p>
              五个根路由注册于 <code>pages.json</code>，根级跳转使用 <code>uni.switchTab</code>，二级页面使用 <code>uni.navigateTo</code>。系统返回由 <code>onBackPress</code> 统一消费：先收起输入法、弹层与未保存草稿，再执行退栈。
            </p>
          </article>
          <article>
            <span>PERSISTENCE / 02</span>
            <h4>快照与恢复</h4>
            <p>
              业务按域拆分，封套包含 <code>schemaVersion</code>、<code>revision</code>、<code>updatedAt</code>。提交前保留上一份有效快照，写后读校验；失败不向 UI 发布成功，未知版本保护原数据，损坏时按域恢复。
            </p>
          </article>
          <article>
            <span>DOMAIN / 03</span>
            <h4>可测试的领域层</h4>
            <p>
              排课校验、日期筛选、检索与统计均以纯 JavaScript 函数实现。课程冲突按同一天区间重叠判定：<code>newStart &lt; existingEnd &amp;&amp; existingStart &lt; newEnd</code>；时钟与存储可注入，供 Node 测试复用。
            </p>
          </article>
        </div>

        <div class="tsheet__closing">
          <div class="contract-card">
            <span class="contract-card__label">DATA CONTRACT / 域快照封套（示意）</span>
            <pre><code>{
  "schemaVersion": 2,
  "revision": 1,
  "updatedAt": "2026-…",
  "data": {
    "courses": [],
    "preferences": { "mode": "demo" }
  }
}</code></pre>
          </div>
          <div class="term-cloud">
            <span>LOCAL-FIRST</span>
            <span>SNAPSHOT</span>
            <span>SCHEMA VERSIONING</span>
            <span>IDEMPOTENT COMMIT</span>
            <span>BACKUP / RECOVERY</span>
            <span>LIFECYCLE</span>
            <span>OFFLINE READY</span>
            <p>验证基线 / OPPO PDHM00 · Android 13 · arm64-v8a · 1080 × 2400 · 480 dpi</p>
          </div>
        </div>

        <footer class="tsheet__footer">
          <span>SHEET 01 / 03</span>
          <span>APPLICATION ARCHITECTURE</span>
          <a href="#tech-intelligence" @click.prevent="goToSheet('tech-intelligence')">NEXT / 05.2 <i aria-hidden="true">↓</i></a>
        </footer>
      </article>

      <!-- 05.2 Intelligence -->
      <article
        id="tech-intelligence"
        class="tsheet tsheet--intelligence"
        :class="{ 'is-active': activeSheet === 'tech-intelligence' }"
      >
        <header class="tsheet__head">
          <span class="tsheet__num">05.2</span>
          <div class="tsheet__title">
            <span>RETRIEVAL-AUGMENTED SERVICE</span>
            <h3>RAG 驱动的校园问答<br /><em>与地理检索链路</em></h3>
          </div>
          <div class="tsheet__stamp">
            <span>NODE.JS</span>
            <span>SQLITE</span>
            <span>FTS5</span>
          </div>
        </header>

        <div class="tsheet__lead-row">
          <p>
            服务端以 Node.js 22 + Express 5 + TypeScript 构建，Zod 负责接口边界校验，SQLite 承载知识条目与迁移版本。问答采用 FTS5 + BM25 的检索增强生成链路；地图能力通过后端代理高德 Web 服务，客户端保留原生地图桥。
          </p>
          <dl class="spec-table">
            <div><dt>SERVER</dt><dd>Node 22.22.2 · Express 5.3</dd></div>
            <div><dt>LANGUAGE</dt><dd>TypeScript 5.9 · strict</dd></div>
            <div><dt>VALIDATION</dt><dd>Zod 4 · 16 KiB body limit</dd></div>
            <div><dt>DATABASE</dt><dd>node:sqlite · DatabaseSync</dd></div>
            <div><dt>RETRIEVAL</dt><dd>FTS5 · BM25 · keyword fallback</dd></div>
            <div><dt>MODEL</dt><dd>Xiaomi MiMo · OpenAI-compatible</dd></div>
          </dl>
        </div>

        <div class="rag-layout">
          <div class="rag-copy">
            <span class="block-label">EXECUTION GRAPH / 请求执行图</span>
            <p>
              一次问答从客户端消息封套开始，经过参数校验、全文检索、上下文压缩、模型生成与引用校验，最终以结构化 JSON 返回。任一上游失败都进入可识别的降级分支，而不是把异常暴露给界面。
            </p>
            <div class="rag-badges">
              <span>REQUEST ID</span>
              <span>CONTEXT BUDGET</span>
              <span>CITATION GROUNDING</span>
              <span>GRACEFUL DEGRADATION</span>
            </div>

            <div class="context-window" aria-hidden="true">
              <div class="context-window__top">
                <span>CONTEXT WINDOW</span>
                <span>4 × 8 SEGMENTS</span>
              </div>
              <div class="context-window__bars">
                <i v-for="n in 8" :key="n" :class="{ 'is-muted': n > 6 }"></i>
              </div>
              <div class="context-window__meta">
                <span>≤ 1,200 UTF-16</span>
                <span>OVERLAPPING WINDOWS</span>
                <span>TOP-K 4</span>
              </div>
            </div>
          </div>

          <div class="rag-pipeline">
            <div class="rag-step">
              <span class="rag-step__num">01</span>
              <div><strong>CLIENT REQUEST</strong><p><code>POST /api/chat</code> · message / conversationId / history</p></div>
              <span>≤ 16 KiB</span>
            </div>
            <div class="rag-step">
              <span class="rag-step__num">02</span>
              <div><strong>BOUNDARY VALIDATION</strong><p>Zod schema · CORS allowlist · user/assistant history only</p></div>
              <span>SCHEMA</span>
            </div>
            <div class="rag-step">
              <span class="rag-step__num">03</span>
              <div><strong>HYBRID RETRIEVAL</strong><p>FTS5 MATCH · BM25 · title 8 / keywords 5 / body 1</p></div>
              <span>TOP 4</span>
            </div>
            <div class="rag-step">
              <span class="rag-step__num">04</span>
              <div><strong>CONTEXT BUDGET</strong><p>≤ 8 segments / entry · ≤ 1,200 UTF-16 · overlapping windows</p></div>
              <span>CHUNKED</span>
            </div>
            <div class="rag-step">
              <span class="rag-step__num">05</span>
              <div><strong>MODEL INFERENCE</strong><p>MiMo Chat Completions · 60s upstream timeout</p></div>
              <span>RAG / GENERAL</span>
            </div>
            <div class="rag-step">
              <span class="rag-step__num">06</span>
              <div><strong>CITATION CHECK</strong><p>validate reference indices · dedupe sources · fallback guard</p></div>
              <span>SOURCES</span>
            </div>
          </div>
        </div>

        <div class="intel-contract">
          <div class="api-card">
            <span class="contract-card__label">API CONTRACT / 问答响应</span>
            <pre><code>POST /api/chat
{
  "message": "图书馆几点闭馆？",
  "conversationId": "…",
  "history": []
}

200 OK
{
  "mode": "rag",
  "model": "mimo-v2.6-flash",
  "answer": "…",
  "sources": [{ "id": "…", "title": "…" }]
}</code></pre>
          </div>

          <div class="mode-board">
            <span class="block-label">ANSWER MODES / 回答模式</span>
            <div class="mode-row mode-row--rag">
              <span>rag</span>
              <p>命中知识条目，生成有依据的回答并返回引用来源。</p>
            </div>
            <div class="mode-row">
              <span>general</span>
              <p>无有效上下文，模型作答，<code>sources</code> 为空。</p>
            </div>
            <div class="mode-row mode-row--fallback">
              <span>fallback</span>
              <p>未配置、超时、限流或上游异常时返回服务端备用答复。</p>
            </div>
          </div>
        </div>

        <div class="tsheet__notes">
          <article>
            <span>RETRIEVAL / 01</span>
            <h4>检索归一化</h4>
            <p>
              查询统一全半角、大小写与空白；中文索引使用相邻双字，结合中文分词与别名映射；英文按整词匹配。FTS5 不可用时自动降级为参数化关键词检索，保持同一套字段评分。
            </p>
          </article>
          <article>
            <span>TRANSACTION / 02</span>
            <h4>迁移与索引事务</h4>
            <p>
              SQLite 使用 <code>BEGIN IMMEDIATE</code> 获取写锁，按连续版本执行迁移；知识导入在单一事务中完成主表写入与 FTS 索引同步，任一步失败整批回滚。
            </p>
          </article>
          <article>
            <span>RESILIENCE / 03</span>
            <h4>降级与可观测性</h4>
            <p>
              健康检查实际查询 <code>schema_version</code> 并核对版本，数据库异常返回 <code>503 / SERVICE_UNAVAILABLE</code>。仓储日志只记录错误类别、域与请求 ID，不记录消息正文、密钥或敏感配置。
            </p>
          </article>
        </div>

        <div class="map-service">
          <div class="map-service__title">
            <span>MAP SERVICE GRAPH</span>
            <strong>原生地图 + Web 服务双通道</strong>
          </div>
          <div class="map-service__facts">
            <span><i>01</i> GCJ-02 坐标系</span>
            <span><i>02</i> AMap V5 · POI / 逆地理 / 步行规划</span>
            <span><i>03</i> plus.maps.create · markers / polyline</span>
            <span><i>04</i> 8s 上游超时 · 60 req/min / client</span>
            <span><i>05</i> 本地校园目录作为离线降级</span>
          </div>
        </div>

        <footer class="tsheet__footer">
          <span>SHEET 02 / 03</span>
          <span>RETRIEVAL &amp; AI</span>
          <a href="#tech-delivery" @click.prevent="goToSheet('tech-delivery')">NEXT / 05.3 <i aria-hidden="true">↓</i></a>
        </footer>
      </article>

      <!-- 05.3 Delivery -->
      <article
        id="tech-delivery"
        class="tsheet tsheet--delivery"
        :class="{ 'is-active': activeSheet === 'tech-delivery' }"
      >
        <header class="tsheet__head">
          <span class="tsheet__num">05.3</span>
          <div class="tsheet__title">
            <span>ENGINEERING DELIVERY</span>
            <h3>从 HBuilderX 到 GitHub Pages<br /><em>的交付与验证</em></h3>
          </div>
          <div class="tsheet__stamp">
            <span>CI/CD</span>
            <span>VITEST</span>
            <span>PAGES</span>
          </div>
        </header>

        <div class="delivery-lead">
          <p>
            应用端、服务端与展示端采用三条独立交付链路，共享同一套质量门禁：构建成功、测试通过、真机或线上冒烟验证。展示站通过 Vite 生成内容哈希静态资产，再由 GitHub Actions 发布到 Pages。
          </p>
          <div class="delivery-legend">
            <span><i></i> BUILD</span>
            <span><i></i> VERIFY</span>
            <span><i></i> RELEASE</span>
            <span><i></i> OBSERVE</span>
          </div>
        </div>

        <div class="delivery-layout">
          <div class="build-matrix">
            <div class="build-matrix__bar"><span>BUILD MATRIX / 构建矩阵</span><span>04 LAYERS</span></div>
            <div class="build-row">
              <span class="build-row__key">APP</span>
              <div><strong>uni-app · Vue 3</strong><p>HBuilderX 5.34 · Vue 3 compiler · targetSdk 36 · minSdk 21</p></div>
              <em>ANDROID</em>
            </div>
            <div class="build-row">
              <span class="build-row__key">API</span>
              <div><strong>Node.js · Express 5</strong><p>Node 22.22.2 · TypeScript 5.9 strict · SQLite 3.51 · systemd + nginx</p></div>
              <em>SERVER</em>
            </div>
            <div class="build-row">
              <span class="build-row__key">WEB</span>
              <div><strong>Vue 3 · Vite</strong><p>GitHub Actions · GitHub Pages · content-hashed assets</p></div>
              <em>STATIC</em>
            </div>
            <div class="build-row">
              <span class="build-row__key">MEDIA</span>
              <div><strong>WebP · H.264 / AAC</strong><p>1080p · faststart · poster-first · responsive delivery</p></div>
              <em>ASSET</em>
            </div>
          </div>

          <div class="delivery-pipeline">
            <span class="block-label">DELIVERY PIPELINE / 交付管线</span>
            <div class="delivery-step">
              <span>01</span><strong>BUILD</strong>
              <p>HBuilderX 资源编译 · tsc · Vite production build</p>
            </div>
            <div class="delivery-step">
              <span>02</span><strong>VERIFY</strong>
              <p>Node test · Vitest · ADB smoke · browser checks</p>
            </div>
            <div class="delivery-step">
              <span>03</span><strong>RELEASE</strong>
              <p>App 资源同步 · Pages artifact · atomic deploy</p>
            </div>
            <div class="delivery-step">
              <span>04</span><strong>OBSERVE</strong>
              <p><code>/api/health</code> · schema version · live URL probe</p>
            </div>
          </div>
        </div>

        <div class="delivery-quality">
          <article class="quality-card quality-card--wide">
            <span class="block-label">DEVICE BASELINE / 真机基线</span>
            <div class="quality-metrics">
              <div><strong>112–313<span>ms</span></strong><small>7 次导航交互<br />含 USB 与检测开销</small></div>
              <div><strong>28 / 16<span>ms</span></strong><small>两段 gfxinfo<br />第 90 百分位帧耗时</small></div>
              <div><strong>1080 × 2400</strong><small>OPPO PDHM00<br />Android 13 · API 33 · 480 dpi</small></div>
            </div>
            <p class="quality-note">
              单机型采样，包含测试链路开销，不构成跨设备性能承诺。真机验收覆盖飞行模式冷启动、进程强停后恢复、五个根路由切换与本地数据回读。
            </p>
          </article>

          <article class="quality-card">
            <span class="block-label">FAULT INJECTION / 故障注入</span>
            <h4>把失败路径纳入交付</h4>
            <ul>
              <li>存储写入失败与回读不一致</li>
              <li>主快照损坏 / 备份恢复</li>
              <li>未知 schemaVersion 保护</li>
              <li>SQLite 迁移失败整批回滚</li>
            </ul>
          </article>

          <article class="quality-card">
            <span class="block-label">SECURITY BOUNDARY / 安全边界</span>
            <h4>密钥不进入客户端</h4>
            <ul>
              <li>模型与地图凭据仅存服务端环境变量</li>
              <li>CORS 白名单与请求体大小限制</li>
              <li>地图接口 60 req/min / client</li>
              <li>数据库异常统一返回公开错误码</li>
            </ul>
          </article>
        </div>

        <div class="topology-card">
          <span class="contract-card__label">RUNTIME TOPOLOGY / 部署拓扑</span>
          <div class="topology-flow">
            <div><span>CLIENT</span><strong>Android App</strong><small>WebView + native modules</small></div>
            <i>→</i>
            <div><span>EDGE</span><strong>nginx reverse proxy</strong><small>TLS termination · /api/</small></div>
            <i>→</i>
            <div><span>SERVICE</span><strong>Express 5</strong><small>internal :3000</small></div>
            <i>→</i>
            <div><span>DATA</span><strong>SQLite + upstream</strong><small>FTS5 · AMap · MiMo</small></div>
          </div>
        </div>

        <div class="tsheet__closing tsheet__closing--delivery">
          <div class="term-cloud">
            <span>CI/CD</span>
            <span>FASTSTART</span>
            <span>CONTENT HASH</span>
            <span>OBSERVABILITY</span>
            <span>FAULT INJECTION</span>
            <span>SECRET ISOLATION</span>
            <span>SMOKE TEST</span>
            <span>ATOMIC DEPLOY</span>
          </div>
          <div class="delivery-note">
            <span>DELIVERY NOTE</span>
            <p>
              本站本身也是交付链路的样本：视频以 <code>preload="metadata"</code> 按需加载，界面截图使用 WebP，构建产物带内容哈希并通过 <code>/zhixiaotong-showcase/</code> 基路径发布。
            </p>
          </div>
        </div>

        <footer class="tsheet__footer">
          <span>SHEET 03 / 03</span>
          <span>ENGINEERING DELIVERY</span>
          <a href="#deck">NEXT / 06 DECK <i aria-hidden="true">↓</i></a>
        </footer>
      </article>

      <div v-if="activeSheet === 'tech-delivery'" class="dossier-end">
        <span>05 / END OF DOSSIER</span>
        <p>技术档案依据智校通工程与验收文档整理。敏感配置、上游密钥、证书与服务器地址不在展示站公开。</p>
        <a href="#deck">继续查看汇报资料 <i aria-hidden="true">↓</i></a>
      </div>
    </div>
  </section>
</template>
