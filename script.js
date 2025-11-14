const tabs = document.querySelectorAll('.nav-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
  
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    contents.forEach(c => c.classList.remove('active'));
    const target = tab.textContent.toLowerCase();
    document.getElementById(target).classList.add('active');
  });
});
