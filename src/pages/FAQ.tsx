import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { DEFAULT_LANG, isSupportedLang } from '../i18n/config';

import { faqTranslations, faqUi } from "./faqTranslations";

const faqs = [
  {
    q_zh: '为什么使用 SaveShipCost？',
    q_en: 'Why use SaveShipCost?',
    a_zh: (
      <>
        <p>SaveShipCost 是一个跨境物流比价平台。</p>
        <p>我们整合多家中国与加拿大货代公司价格，帮助用户快速比较空运、海运价格，避免逐家询价浪费时间。</p>
      </>
    ),
    a_en: (
      <>
        <p>SaveShipCost is a cross-border shipping comparison platform.</p>
        <p>We collect pricing information from multiple freight forwarders between China and Canada, allowing users to compare air and sea freight options quickly and efficiently.</p>
      </>
    ),
  },
  {
    q_zh: '从中国寄到加拿大大概多少钱？',
    q_en: 'How much does shipping from China to Canada cost?',
    a_zh: (
      <>
        <p>价格通常根据以下因素决定：</p>
        <ul>
          <li>实际重量或体积重量</li>
          <li>普货或敏感货</li>
          <li>空运或海运</li>
          <li>目的城市</li>
          <li>时效要求</li>
        </ul>
        <p>询价时请提供起运地、加拿大目的城市及邮编、货物品类、包装后尺寸和重量。要求货代列明币种、报价日期及有效期，并确认提货、清关、税费和末端派送是否包含在总价内。</p>
      </>
    ),
    a_en: (
      <>
        <p>Shipping costs depend on:</p>
        <ul>
          <li>Actual weight or volumetric weight</li>
          <li>General or sensitive cargo</li>
          <li>Air freight or sea freight</li>
          <li>Destination city</li>
          <li>Delivery speed</li>
        </ul>
        <p>For a comparable quote, provide the origin, Canadian destination city and postal code, cargo type, and packed dimensions and weight. Ask for the currency, quote date and expiry, and whether pickup, customs clearance, taxes and final delivery are included in the total.</p>
      </>
    ),
  },
  {
    q_zh: '什么是体积重量？',
    q_en: 'What is volumetric weight?',
    a_zh: (
      <>
        <p>体积重量反映包裹占用的空间。空运或快递常比较实际重量与体积重量，并按较大者计费；适用系数、最低收费和进位规则需向货代确认。</p>
        <p>使用包装后的外尺寸：长（cm）× 宽（cm）× 高（cm）÷ 渠道系数 = 体积重量（kg）。5000 和 6000 是不同渠道可能采用的系数，不能自行选择较便宜的一个。</p>
        <p><strong>计算示例（不是运费报价）：</strong>一箱 50 × 40 × 30 cm、实重 8 kg 的货物，按 6000 计算，体积重为 10 kg；按 5000 计算则为 12 kg。比较实际重量后，对应计费重分别为 10 kg 和 12 kg，尚未计入货代的进位或最低收费规则。</p>
        <p>不要把空运系数直接套用到海运。海运拼箱可能按体积与重量的计费规则核算，整柜则按柜报价；请确认最低计费量和目的地费用。</p>
        <p>参考：<a href="https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html" target="_blank" rel="noopener noreferrer">DHL 计费重量说明</a>。具体报价以所选货代的书面条款为准。</p>
      </>
    ),
    a_en: (
      <>
        <p>Volumetric weight reflects the space a package occupies. Air freight and courier services commonly compare actual and volumetric weight and charge for the greater figure. Confirm the divisor, minimum charge and rounding rules with your forwarder.</p>
        <p>Use packed outer dimensions: length (cm) × width (cm) × height (cm) ÷ the service’s divisor = volumetric weight (kg). Divisors such as 5000 and 6000 belong to different service rules; you cannot simply choose the cheaper result.</p>
        <p><strong>Worked example, not a freight quote:</strong> a 50 × 40 × 30 cm box weighing 8 kg has a volumetric weight of 10 kg with a divisor of 6000, or 12 kg with 5000. Comparing with actual weight gives 10 kg or 12 kg respectively, before the provider’s rounding or minimum-charge rules.</p>
        <p>Do not apply an air-freight divisor directly to sea freight. LCL billing can compare volume and weight under the service’s rules, while FCL is quoted per container. Confirm minimum billable quantities and destination charges.</p>
        <p>Reference: <a href="https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html" target="_blank" rel="noopener noreferrer">DHL’s chargeable weight guide</a>. Your selected forwarder’s written terms govern the quote.</p>
      </>
    ),
  },
  {
    q_zh: '普货和敏感货有什么区别？',
    q_en: 'What is general cargo vs sensitive cargo?',
    a_zh: (
      <>
        <p>普货：衣服、书籍、日用品</p>
        <p>敏感货：电子产品、电池、化妆品、液体、品牌商品</p>
        <p>敏感货通常需要特殊渠道，费用更高。</p>
      </>
    ),
    a_en: (
      <>
        <p>General cargo: clothing, books, household goods</p>
        <p>Sensitive cargo: electronics, batteries, cosmetics, liquids, branded items</p>
        <p>Sensitive cargo usually requires special handling and may cost more.</p>
      </>
    ),
  },
  {
    q_zh: 'SaveShipCost 是物流公司吗？',
    q_en: 'Does SaveShipCost handle shipments?',
    a_zh: (
      <>
        <p>不是。SaveShipCost 仅提供价格比较服务，不直接参与运输。</p>
        <p>用户需自行联系所选物流公司。</p>
      </>
    ),
    a_en: (
      <>
        <p>No. SaveShipCost is a price comparison platform only. We do not directly handle shipments.</p>
        <p>You will contact the selected shipping company directly.</p>
      </>
    ),
  },
  {
    q_zh: '空运和海运哪个更便宜？',
    q_en: 'Is air freight cheaper than sea freight?',
    a_zh: (
      <>
        <ul>
          <li>空运：速度快（5–10天），价格较高</li>
          <li>海运：价格便宜，时间较长（20–40天）</li>
        </ul>
        <p>如果不着急，海运通常更省钱。</p>
      </>
    ),
    a_en: (
      <>
        <ul>
          <li>Air freight: fast (5–10 days), more expensive</li>
          <li>Sea freight: cheaper, slower (20–40 days)</li>
        </ul>
        <p>If time is not urgent, sea freight is usually more economical.</p>
      </>
    ),
  },
  {
    q_zh: '我如何快速找到最便宜方案？',
    q_en: 'How do I find the cheapest shipping option?',
    a_zh: (
      <>
        <ol>
          <li>选择线路（中国 → 加拿大 / 加拿大 → 中国）</li>
          <li>选择城市</li>
          <li>选择空运或海运</li>
          <li>对比不同商家报价</li>
        </ol>
        <p>建议：重量较大可优先考虑海运。</p>
      </>
    ),
    a_en: (
      <>
        <ol>
          <li>Select route (China → Canada or Canada → China)</li>
          <li>Select city</li>
          <li>Choose air or sea freight</li>
          <li>Compare different providers</li>
        </ol>
        <p>Tip: For heavier shipments, sea freight may offer better value.</p>
      </>
    ),
  },
  {
    q_zh: '每个城市价格一样吗？',
    q_en: 'Are shipping prices the same in every city?',
    a_zh: (
      <>
        <p>不完全一样。价格会因起运城市、目的城市以及商家渠道不同而变化。</p>
      </>
    ),
    a_en: (
      <>
        <p>Not exactly. Prices may vary depending on origin city, destination city, and shipping provider.</p>
      </>
    ),
  },
  {
    q_zh: '从中国寄到加拿大需要多长时间？',
    q_en: 'How long does shipping from China to Canada take?',
    a_zh: (
      <>
        <p>时效因运输方式不同而差异较大：</p>
        <ul>
          <li><strong>空运（普货）</strong>：5–10 个工作日</li>
          <li><strong>空运（敏感货）</strong>：7–14 个工作日</li>
          <li><strong>海运拼柜（LCL）</strong>：20–35 天</li>
          <li><strong>海运整柜（FCL）</strong>：25–40 天</li>
          <li><strong>国际快递（DHL/FedEx）</strong>：3–7 天（价格较高）</li>
        </ul>
        <p>清关、节假日及货量高峰期可能导致额外延误。</p>
      </>
    ),
    a_en: (
      <>
        <p>Transit times vary significantly by shipping method:</p>
        <ul>
          <li><strong>Air freight (general cargo)</strong>: 5–10 business days</li>
          <li><strong>Air freight (sensitive cargo)</strong>: 7–14 business days</li>
          <li><strong>Sea freight LCL (shared container)</strong>: 20–35 days</li>
          <li><strong>Sea freight FCL (full container)</strong>: 25–40 days</li>
          <li><strong>Express courier (DHL/FedEx/UPS)</strong>: 3–7 days (higher cost)</li>
        </ul>
        <p>Customs clearance delays, public holidays, and peak seasons can add extra time. Compare providers on SaveShipCost for the latest estimated delivery windows.</p>
      </>
    ),
  },
  {
    q_zh: '从中国寄到加拿大最便宜的方式是什么？',
    q_en: 'What is the cheapest way to ship from China to Canada?',
    a_zh: (
      <>
        <p>没有一个重量门槛能保证某种运输方式最便宜。请按同一批货物、同一加拿大目的地和同一送达范围比较书面总价。</p>
        <ul>
          <li><strong>先量货物</strong>：记录每箱包装后的尺寸、实际重量和箱数，向货代确认体积重系数、进位和最低收费。</li>
          <li><strong>同时询价</strong>：让适合承运该货物的空运、快递和海运渠道分别报价。海运拼箱需确认计费体积与最低计费量；整柜按柜报价，不能仅凭公斤数判断划算。</li>
          <li><strong>统一比较范围</strong>：区分到港、到仓和到门；列明提货、清关服务、税费和末端派送是否包含，未说明的费用标为待确认。</li>
          <li><strong>核对日期与时效</strong>：保留币种、报价日期和有效期，确认时效从何时算起、到哪一环节结束，是否包含清关和派送。</li>
        </ul>
        <p>先用 SaveShipCost 筛选服务商，再请服务商按实际货物确认可用服务及最终总价。页面展示价格不等于实时确认的报价，也不保证固定比例的节省。</p>
        <p>计费重参考：<a href="https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html" target="_blank" rel="noopener noreferrer">DHL 计费重量说明</a>。</p>
      </>
    ),
    a_en: (
      <>
        <p>No weight threshold guarantees the cheapest shipping method. Compare written totals for the same cargo, Canadian destination and delivery scope.</p>
        <ul>
          <li><strong>Measure first</strong>: record each packed box’s dimensions, actual weight and the number of boxes. Confirm the volumetric divisor, rounding and minimum charge with the provider.</li>
          <li><strong>Request alternatives</strong>: ask eligible air, courier and sea services for quotes. For LCL, confirm billable volume and minimum quantities. FCL is quoted per container, so kilograms alone do not determine value.</li>
          <li><strong>Match the scope</strong>: distinguish port, warehouse and door delivery. Ask whether pickup, clearance services, taxes and final delivery are included; mark unspecified charges as awaiting confirmation.</li>
          <li><strong>Check dates and timing</strong>: keep the currency, quote date and expiry. Confirm when the transit estimate starts and ends and whether it includes clearance and delivery.</li>
        </ul>
        <p>Use SaveShipCost to shortlist providers, then ask them to confirm available services and the final total for your cargo. Listed prices are not live confirmed quotes and do not guarantee a fixed percentage saving.</p>
        <p>Chargeable weight reference: <a href="https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html" target="_blank" rel="noopener noreferrer">DHL’s chargeable weight guide</a>.</p>
      </>
    ),
  },
  {
    q_zh: '从中国寄到加拿大每公斤大约多少钱？',
    q_en: 'How much does it cost to ship to Canada from China per kg?',
    a_zh: (
      <>
        <p>不能只用一个每公斤价格判断整票运费。先确认计费重量、计价单位和最低收费，再比较同一批货、同一目的地的书面总价。</p>
        <ul>
          <li><strong>首重与续重</strong>：确认首重覆盖多少公斤、续重如何进位，以及是否有最低计费量。</li>
          <li><strong>附加费用</strong>：逐项询问燃油、偏远地区、提货、清关、税费和派送费用是否适用及是否已包含。</li>
          <li><strong>海运报价</strong>：确认按公斤、立方米还是整柜报价，不要在缺少计费规则时直接换算成每公斤价格。</li>
          <li><strong>币种与日期</strong>：保留原始币种、报价日期和有效期；不同币种比较时记录采用的汇率与日期。</li>
        </ul>
        <p>把网站列出的价格作为询价起点。下单前请货代根据你的实际货物确认最终总价，未列出的费用不能默认视为零。</p>
      </>
    ),
    a_en: (
      <>
        <p>A per-kg rate alone does not establish the shipment total. Confirm billable weight, the pricing unit and minimum charges, then compare written totals for the same cargo and destination.</p>
        <ul>
          <li><strong>First and additional weight</strong>: confirm the weight covered by the first charge, rounding for additional weight and any minimum billable quantity.</li>
          <li><strong>Additional charges</strong>: ask whether fuel, remote-area, pickup, clearance, tax and delivery charges apply and whether each is included.</li>
          <li><strong>Sea freight</strong>: confirm whether the quote is per kg, cubic metre or container. Do not convert it to a per-kg rate without the billing rules.</li>
          <li><strong>Currency and date</strong>: keep the original currency, quote date and expiry. Record the exchange rate and date when comparing currencies.</li>
        </ul>
        <p>Use listed prices as a starting point for an enquiry. Before booking, ask the forwarder to confirm the final total for your actual cargo. An unlisted charge should not be assumed to be zero.</p>
      </>
    ),
  },
  {
    q_zh: '我在加拿大，想从美国寄东西过来，有什么推荐？',
    q_en: 'I am in Canada — how can I ship from the US to Canada cheaply?',
    a_zh: (
      <>
        <p>从美国寄货到加拿大，常见方式：</p>
        <ul>
          <li><strong>USPS First Class → Canada Post</strong>：轻小包裹最便宜</li>
          <li><strong>UPS / FedEx 商业账号</strong>：中大型包裹更合适</li>
          <li><strong>转运公司</strong>：部分美国电商不直发加拿大，可先寄到美国转运仓再转至加拿大</li>
        </ul>
        <p>如您需要从<strong>中国</strong>寄货到加拿大（或从加拿大寄回中国），SaveShipCost 专门对比华人货代价格，欢迎使用。</p>
      </>
    ),
    a_en: (
      <>
        <p>Options for shipping from the US to Canada:</p>
        <ul>
          <li><strong>USPS + Canada Post</strong>: cheapest for small parcels under 2 kg</li>
          <li><strong>UPS / FedEx cross-border</strong>: reliable for mid-to-large packages</li>
          <li><strong>US forwarding warehouses</strong>: useful if a US retailer (e.g., Target, Ulta) doesn't ship to Canada directly — ship to a US address, then forward to Canada</li>
        </ul>
        <p><strong>Note:</strong> SaveShipCost specialises in <strong>China ↔ Canada</strong> freight comparison. If you need to ship goods between China and Canada, compare quotes from multiple Chinese freight forwarders here.</p>
      </>
    ),
  },
  {
    q_zh: '华人货代和 FedEx/UPS 有什么区别？',
    q_en: 'What is the difference between a Chinese freight forwarder and FedEx/UPS?',
    a_zh: (
      <>
        <ul>
          <li><strong>FedEx / UPS / DHL</strong>：按件收费，速度快（3–7天），但价格贵，不适合重货</li>
          <li><strong>华人货代</strong>：按公斤计费，价格低 30–60%，适合中重量包裹，提供中文客服</li>
          <li><strong>货代拼邮</strong>：多人拼一票，利用首重价格，适合小包裹</li>
        </ul>
        <p>大多数加拿大华人寄中国包裹都选择华人货代，价格更透明，沟通更方便。</p>
      </>
    ),
    a_en: (
      <>
        <ul>
          <li><strong>FedEx / UPS / DHL</strong>: Per-shipment pricing, fast (3–7 days), expensive for heavy goods</li>
          <li><strong>Chinese freight forwarders</strong>: Per-kg pricing, 30–60% cheaper, Chinese-language customer support, ideal for 5–200 kg</li>
          <li><strong>Consolidated first-weight</strong>: Multiple senders share one shipment — cheapest for small packages under 2 kg</li>
        </ul>
        <p>Most Chinese-Canadians use freight forwarders for China–Canada shipping. SaveShipCost compares quotes from all major providers so you get the best rate without calling each one individually.</p>
      </>
    ),
  },
];

const FAQ: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = isSupportedLang(i18n.language) ? i18n.language : DEFAULT_LANG;
  const ui = faqUi[lang];
  const localized = lang === 'fr' || lang === 'es'
    ? faqTranslations[lang].map(([question, paragraphs], index) => ({
        question,
        answer: <>{paragraphs.map(p => <p key={p}>{p}</p>)}{(index === 2 || index === 9) && <p><a href="https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html" target="_blank" rel="noopener noreferrer">{ui.reference}</a></p>}</>,
      }))
    : faqs.map(item => ({question: lang === 'zh' ? item.q_zh : item.q_en, answer: lang === 'zh' ? item.a_zh : item.a_en}));
  return (
    <div data-testid="faq-content" lang={lang} style={{ background: '#f0f2f5', minHeight: '100%', padding: '40px 20px' }}>
      <Helmet>
        <title>{t('pageMeta.faq.title')}</title>
        <meta name="description" content={t('pageMeta.faq.description')} />
        <meta name="keywords" content={t('pageMeta.faq.keywords')} />
      </Helmet>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h1 style={{textAlign: 'center', fontSize: 28, fontWeight: 800, color: '#0d1b4b', marginBottom: 40}}>SaveShipCost – {ui.title}</h1>
        <nav aria-label={ui.nav} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
          <Link to={`/${lang}`}>{ui.weight}</Link>
          <Link to={`/${lang}/air-freight`}>{ui.air}</Link>
          <Link to={`/${lang}/sea-freight`}>{ui.sea}</Link>
        </nav>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {localized.map((item, idx) => (
            <section key={idx} style={{background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', padding: '24px 28px', borderLeft: '4px solid #667eea'}}>
              <h2 style={{fontSize: 16, fontWeight: 700, color: '#0d1b4b', marginTop: 0}}>{idx + 1}. {item.question}</h2>
              <div style={{fontSize: 14, color: '#3a4a6b', lineHeight: 1.9}}>{item.answer}</div>
            </section>
          ))}
        </div>
        <div style={{marginTop: 40, textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: 12, padding: '28px 20px', color: '#fff'}}>
          <p style={{fontSize: 16, fontWeight: 700, margin: '0 0 8px'}}>{ui.more}</p>
          <p style={{fontSize: 13, opacity: 0.85, margin: '0 0 16px'}}>{ui.help}</p>
          <Link to={`/${lang}/contact`} style={{display: 'inline-block', background: '#fff', color: '#764ba2', fontWeight: 700, fontSize: 14, borderRadius: 8, padding: '8px 24px', textDecoration: 'none'}}>{ui.contact}</Link>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
