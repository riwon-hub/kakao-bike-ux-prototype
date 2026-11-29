/* 프로토타입 진행 안내 띠
 * 참여자가 설명 없이도 지금 무엇을 하면 되는지 알 수 있게, 휴대폰 화면 단계(data-stage)에 맞춰
 * "목적지를 검색해 주세요 → 반납 구역 선택 → 바이크 대여 → 이동 → 반납" 안내를 화면 위쪽에 띄움.
 * 프로토타입 단계(body[data-step=proto])에서만 보임. 휴대폰 화면 밖에 있어서 사용 기록(클릭)에는 섞이지 않음.
 */
(() => {
  const phone = document.getElementById('phone');
  if (!phone) return;
  const primary = document.getElementById('primary');
  const STEPS = 5;
  const bar = document.createElement('div');
  bar.className = 'proto-guide';
  bar.setAttribute('role', 'status');
  bar.setAttribute('aria-live', 'polite');
  bar.innerHTML = '<span class="proto-guide-step"></span><span class="proto-guide-text"></span>';
  document.body.appendChild(bar);
  const stepEl = bar.querySelector('.proto-guide-step');
  const textEl = bar.querySelector('.proto-guide-text');

  function message() {
    const stage = phone.dataset.stage;
    const button = (primary?.textContent || '').trim();
    switch (stage) {
      case 'home': return [1, '목적지를 검색해 주세요'];
      case 'search': return [1, '가려는 목적지를 입력하고 선택해 주세요'];
      case 'zone': return [2, '바이크를 반납할 구역을 선택해 주세요'];
      case 'pick':
        if (button === '이용 시작') return [3, '바이크에 도착했어요. 바이크를 대여해 주세요'];
        if (button === '바이크로 이동 중') return [3, '바이크까지 걸어가는 중이에요. 잠시만 기다려 주세요'];
        return [3, '탈 바이크를 골라 대여해 주세요'];
      case 'scan': return [3, 'QR을 스캔해 바이크를 대여해 주세요'];
      case 'ride': return [4, '목적지로 이동 중이에요. 도착하면 반납해 주세요'];
      case 'arrived': return [5, '목적지에 도착했어요. 바이크를 반납해 주세요'];
      case 'camera': case 'photo': return [5, '반납한 바이크 사진을 찍어 제출해 주세요'];
      case 'pay': return [5, '이용 요금을 결제해 주세요'];
      case 'done': return [5, '반납 완료! 이용 완료를 누르면 설문으로 넘어가요'];
      default: return null;
    }
  }
  let last = '';
  function paint() {
    const m = message();
    bar.hidden = !m;
    if (!m) return;
    const [step, text] = m;
    if (text === last) return;
    last = text;
    stepEl.textContent = step + '/' + STEPS;
    textEl.textContent = text;
    bar.classList.remove('changed');
    void bar.offsetWidth;
    bar.classList.add('changed');
  }
  new MutationObserver(paint).observe(phone, { attributes: true, attributeFilter: ['data-stage'] });
  if (primary) new MutationObserver(paint).observe(primary, { childList: true, characterData: true, subtree: true });
  paint();
})();
