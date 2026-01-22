// main.js — controls menu, year, likes, contact form
(function(){
  // Menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if(menuToggle && nav){
    menuToggle.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // Set years in footers
  const year = new Date().getFullYear();
  ['year','year2','year3','year4','year5'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.textContent = year;
  });

  // Smooth active link highlighting (simple)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Like button functionality (localStorage)
  document.querySelectorAll('.like-btn').forEach(button => {
    const id = button.dataset.id;
    const countSpan = button.querySelector('.like-count');
    const stored = localStorage.getItem('likes-'+id);
    let count = stored ? parseInt(stored, 10) : 0;
    if(countSpan) countSpan.textContent = String(count);

    button.addEventListener('click', () => {
      count += 1;
      localStorage.setItem('likes-'+id, String(count));
      if(countSpan) countSpan.textContent = String(count);
      // tiny feedback
      button.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 160, easing:'ease-out' });
    });
  });

  // Contact form handler: uses mailto fallback and shows message
  window.handleContact = function handleContact(e){
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const message = formData.get('message') || '';

    // Fallback: open mail client prefilled
    const subject = encodeURIComponent('Website contact from ' + name);
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
    const mailto = `mailto:venkat@example.com?subject=${subject}&body=${body}`;
    // show result text
    const result = document.getElementById('contactResult');
    if(result) result.textContent = 'Opening your mail client…';

    // Try to open mailto (this will open default mail app)
    window.location.href = mailto;

    // Show final note if client didn't open — user can still press "Or email directly"
    setTimeout(() => {
      if(result) result.textContent = 'If your email client did not open, please email venkat@example.com directly.';
    }, 1200);
    return false;
  };

})();
