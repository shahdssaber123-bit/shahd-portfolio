/* الفواتير والإيصالات */
(function () {
  const egp = (n) => Number(n || 0).toLocaleString('ar-EG-u-nu-latn', { maximumFractionDigits: 2 }) + ' ج.م';
  const dt = (s) => new Date(s).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
  const dtShort = (s) => new Date(s).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'numeric' });

  async function viewBilling() {
    const d = await api('/api/billing');
    const sub = d.subscription;
    const subCard = sub ? `
      <div class="bill-sub">
        <div class="bill-sub-main">
          <span class="bill-chip ${sub.status === 'active' ? 'on' : 'off'}">${sub.status === 'active' ? 'فعّال' : 'منتهي'}</span>
          <h2>${esc(sub.plan)}</h2>
          <p>${sub.status === 'active' ? `باقي ${sub.daysLeft} يوم · بيتجدد في ${dt(sub.expiresAt)}` : `انتهى في ${dt(sub.expiresAt)}`}</p>
          <div class="bill-sub-actions">
            <a class="btn" href="#/plans">${icon('crown')} ${sub.status === 'active' ? 'ترقية أو تجديد' : 'فعّل من جديد'}</a>
            <span class="bill-price">${egp(sub.price)}<small>/${sub.period}</small></span>
          </div>
        </div>
        <div class="bill-ring" style="--p:${Math.min(100, Math.round((sub.daysLeft / 30) * 100))}">
          <span><b>${sub.daysLeft}</b><small>يوم باقي</small></span>
        </div>
      </div>` : `
      <div class="bill-sub empty-sub">
        <div class="bill-sub-main">
          <h2>مفيش اشتراك فعّال</h2>
          <p>اشترك في خطة عشان تفتح كل الكورسات والحصص المباشرة.</p>
          <div class="bill-sub-actions"><a class="btn" href="#/plans">${icon('crown')} شوف الخطط</a></div>
        </div>
        <div class="bill-ring" style="--p:0"><span><b>0</b><small>يوم باقي</small></span></div>
      </div>`;

    const rows = d.payments.length ? d.payments.map((p) => `
      <div class="bill-row">
        <span class="bill-ic">${icon('wallet')}</span>
        <div class="bill-row-main">
          <b>${esc(p.title)}</b>
          <small>${dt(p.createdAt)} · ${esc(p.reference)} · ${esc(p.method)}</small>
        </div>
        <div class="bill-row-end">
          <span class="bill-amount">${egp(p.amount)}</span>
          <a class="bill-dl" href="${p.pdf}" target="_blank" rel="noopener">${icon('download')} PDF</a>
        </div>
      </div>`).join('') : `<div class="empty-state">${icon('wallet')}<b>مفيش فواتير لسه</b><span>أول ما تشترك أو تشتري كورس، الإيصال يظهر هنا.</span></div>`;

    return `
    <div class="home-head"><div><h1>الفواتير والاشتراك</h1><p>كل مدفوعاتك وإيصالاتك في مكان واحد</p></div></div>
    ${subCard}
    <div class="bill-stats">
      <div class="stat3"><b>${egp(d.totals.paidThisYear)}</b><span>مدفوع السنة دي</span></div>
      <div class="stat3"><b>${d.totals.count}</b><span>إيصال متاح</span></div>
      <div class="stat3"><b>${d.payments[0] ? dtShort(d.payments[0].createdAt) : '—'}</b><span>آخر عملية</span></div>
    </div>
    <div class="sec">
      <div class="sec-head"><h2>الإيصالات</h2><span style="font-size:11.5px;color:var(--muted)">اضغط PDF لتحميل الإيصال</span></div>
      <div class="card bill-list">${rows}</div>
    </div>`;
  }

  if (typeof VIEWS !== 'undefined') VIEWS['/billing'] = viewBilling;
})();
