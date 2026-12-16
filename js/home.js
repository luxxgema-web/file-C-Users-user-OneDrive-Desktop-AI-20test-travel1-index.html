const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
const searchForm = document.querySelector('#search-form');
const searchStatus = document.querySelector('#search-status');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

mainNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const today = new Date();
const toDateValue = (date) => date.toISOString().split('T')[0];
const checkin = searchForm?.elements.checkin;
const checkout = searchForm?.elements.checkout;
if (checkin && checkout) {
  checkin.min = toDateValue(today);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  checkout.min = toDateValue(tomorrow);
  checkin.addEventListener('change', () => {
    const nextDay = new Date(`${checkin.value}T00:00:00`);
    nextDay.setDate(nextDay.getDate() + 1);
    checkout.min = toDateValue(nextDay);
    if (checkout.value && checkout.value <= checkin.value) checkout.value = '';
  });
}

searchForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(searchForm);
  const destination = data.get('destination')?.trim();
  if (!destination) {
    searchStatus.textContent = '여행할 도시나 지역을 입력해 주세요.';
    searchForm.elements.destination.focus();
    return;
  }
  searchStatus.textContent = `${destination} 숙소를 찾고 있어요. 검색 결과 화면을 준비 중입니다.`;
});
