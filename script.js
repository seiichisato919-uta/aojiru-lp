// スクロールアニメーション
document.addEventListener('DOMContentLoaded', () => {
  // fade-in対象要素にクラスを付与
  const targets = document.querySelectorAll(
    '.feature-card, .problem-list li, .review-card, .nutrient-item, .faq-item, .guarantee-inner, .price-box'
  );

  targets.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));
});
