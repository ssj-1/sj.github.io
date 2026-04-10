document.addEventListener('DOMContentLoaded', function () {
  // 平滑滚动：拦截顶部导航点击，并平滑滚动到目标区块
  const navLinks = document.querySelectorAll('.top-nav a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 立即提问按钮：显示提示信息并平滑滚动到功能介绍区
  const askButton = document.getElementById('ask-button');
  const questionInput = document.getElementById('question-input');
  askButton.addEventListener('click', function () {
    const question = questionInput.value.trim();
    const message = question
      ? `已提交问题：${question}`
      : '请输入一个通信问题后再提问';
    showToast(message);
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // 展开说明按钮：切换隐藏说明内容的显示状态
  const expandButton = document.getElementById('expand-button');
  const expandInfo = document.getElementById('expand-info');
  expandButton.addEventListener('click', function () {
    expandInfo.classList.toggle('hidden');
    expandButton.textContent = expandInfo.classList.contains('hidden') ? '查看项目说明' : '收起说明';
  });
});

function showToast(message) {
  let toast = document.querySelector('.toast-message');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-message';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('visible');
  setTimeout(function () {
    toast.classList.remove('visible');
  }, 2500);
}
