window.addEventListener('load', function() {
    var loader = document.getElementById('loading-screen');
    var content = document.getElementById('main-content');
  
    setTimeout(function() {
      loader.style.display = 'none';
      content.style.display = 'block';
    }, 1000); // زمن انتظار التحميل في مللي ثانية
  });