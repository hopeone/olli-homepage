document.getElementById('year').textContent = new Date().getFullYear();

// index.html에 지정한 PNG를 실제로 읽을 수 있을 때만 첫 화면과 카드에 표시합니다.
document.querySelectorAll('[data-screenshot]').forEach((product) => {
  const screenshot = new Image();
  screenshot.className = 'product-screenshot';
  screenshot.alt = product.dataset.screenshotAlt;

  screenshot.addEventListener('load', () => {
    const details = document.querySelector(`[data-product-details="${product.dataset.product}"]`);
    product.replaceChildren(screenshot);
    details?.append(screenshot.cloneNode());
  }, { once: true });

  // 파일을 아직 추가하지 않았거나 로드에 실패하면 기존 아이콘과 기능 목록이 그대로 보입니다.
  screenshot.src = product.dataset.screenshot;
});
