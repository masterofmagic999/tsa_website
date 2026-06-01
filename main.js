const editorContainer = document.getElementById('editor-container');

if (editorContainer) {
  const quill = new Quill('#editor-container', { theme: 'snow' });

  document.getElementById('post-form').onsubmit = function () {
    document.getElementById('hidden-message').value = quill.root.innerHTML;
  };
}

const navbar = document.querySelector('.navbar');

if (navbar) {
  const stickyTop = navbar.offsetTop;

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('is-fixed', window.scrollY >= stickyTop);
  });
}

