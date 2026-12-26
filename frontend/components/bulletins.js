function renderBulletins() {
  return `<section class="wrap sec bulletins" aria-label="官方赛讯与荣誉榜" aria-roledescription="轮播">
    ${secHead('官方·赛讯', 'OFFICIAL BULLETINS &amp; HONORS', '官方赛讯与荣誉榜')}
    <div class="bulletin-stage">
      <div class="bulletin-frame">
        <div class="bulletin-track">
          ${bulletins.map((b, i) => `
            <article class="bulletin-slide" aria-label="${i+1} / ${bulletins.length}" ${i ? 'inert' : ''}>
              <div class="bulletin-image" style="background-image:var(--img-${b.image.split('.')[0]});background-position:${b.pos || 'center 35%'}"></div>
              <div class="bulletin-grid"></div>
              <span class="bulletin-mark" aria-hidden="true">${b.mark}</span>
              <div class="bulletin-venue">
                <svg viewBox="0 0 100 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 33 36 7 Q40 3 45 6 L55 15 Q60 19 66 16 L85 9 C98 4 100 20 89 23 L60 32 Q55 34 52 29 L47 22 Q43 17 38 24 L24 45 C17 56 0 44 9 33Z"/>
                  <path d="M9 33 36 7 Q40 3 45 6" stroke="#ffb961" stroke-width="3"/><circle cx="9" cy="33" r="3" fill="white"/>
                </svg>${b.location}
              </div>
              <div class="bulletin-caption">
                <div class="bulletin-meta"><strong>${b.tag}</strong>${b.date}</div>
                <h3>${b.title}</h3><p>${b.summary}</p>
                <div class="bulletin-actions">
                  <a href="${b.url}" target="_blank" rel="noopener noreferrer">官方公告 ${icon('arrow-up-right',15)}</a>
                  ${b.rules ? '<button data-act="notice">打开规则告示板</button>' : ''}
                  ${b.credit ? `<span class="bulletin-credit">${b.credit}</span>` : ''}
                </div>
              </div>
            </article>`).join('')}
        </div>
        <button class="bulletin-prev" aria-label="上一条赛讯">${icon('chevron-right',20)}</button>
        <button class="bulletin-next" aria-label="下一条赛讯">${icon('chevron-right',20)}</button>
        <div class="bulletin-dots">${bulletins.map((b,i) =>
          `<button data-slide="${i}" aria-label="第 ${i+1} 条，${b.short}"><i></i></button>`).join('')}
        </div>
        <span class="bulletin-page"></span>
      </div>
      <div class="bulletin-index">
        ${bulletins.map((b,i) => `<button data-slide="${i}">
          <b>${pad(i+1)}</b><span>${b.tag}<small>${b.date}</small></span><strong>${b.short}</strong>
        </button>`).join('')}
        <button class="bulletin-all" data-act="notice">查看全部规则红线与备赛节点 ${icon('arrow-right',16)}</button>
      </div>
    </div>
  </section>`;
}

function attachBulletins(signal) {
  const stage = $('.bulletin-stage');
  const frame = $('.bulletin-frame');
  const track = $('.bulletin-track');
  const slides = $$('.bulletin-slide');
  const controls = $$('.bulletins [data-slide]');
  let index = Number($('.bulletin-index [aria-current=true]')?.dataset.slide || 0);
  function show(next) {
    index = (next + slides.length) % slides.length;
    if (track.contains(document.activeElement)) $('.bulletin-next').focus({preventScroll:true});
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((slide, i) => slide.inert = i !== index);
    controls.forEach(b => b.setAttribute('aria-current', Number(b.dataset.slide) === index));
    $('.bulletin-page').textContent = `${pad(index+1)} / ${pad(slides.length)}`;
  }

  show(index);
  stage.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.dataset.slide != null) show(Number(button.dataset.slide));
    if (button.matches('.bulletin-prev')) show(index-1);
    if (button.matches('.bulletin-next')) show(index+1);
    if (button.dataset.act === 'notice') {
      activeNoticeTab = 'rules';
      activeNoticeId = 'rule-01';
    }
  }, {signal});
  stage.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key) || e.altKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    show(index + (e.key === 'ArrowLeft' ? -1 : 1));
    if (e.target.matches('[data-slide]')) e.target.parentElement.children[index].focus({preventScroll:true});
  }, {signal});

  // The filling dot is the playback clock, including hover and focus pauses.
  stage.addEventListener('animationend', e => {
    if (e.animationName === 'bulletin-fill' && e.target.closest('[aria-current=true]')) show(index+1);
  }, {signal});
  let start;
  frame.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
    stage.classList.add('touching');
  }, {passive:true, signal});
  frame.addEventListener('touchcancel', () => stage.classList.remove('touching'), {signal});
  frame.addEventListener('touchend', e => {
    stage.classList.remove('touching');
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.3)) show(index + (dx < 0 ? 1 : -1));
    start = null;
  }, {signal});
  const pauseHidden = () => stage.classList.toggle('is-hidden', document.hidden);
  document.addEventListener('visibilitychange', pauseHidden, {signal});
  pauseHidden();
}
