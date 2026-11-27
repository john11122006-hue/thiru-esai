function login() {
  const id = document.getElementById('userId').value.trim();
  const pw = document.getElementById('password').value.trim();

  if (id === 'Thiruesai' && pw === 'appuloveesai') {
    // The parent page owns the music player, so it never restarts
    // when the birthday pages change.
    if (window.parent !== window) {
      window.parent.postMessage('birthday-login-success', '*');
    }
    location.href = 'quiz.html';
  } else {
    alert('Wrong User ID or Password ❤️');
  }
}
