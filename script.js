(function(){
  // Hamburger
  var b=document.getElementById('hbg'),n=document.getElementById('nl');
  if (b && n) {
    b.addEventListener('click',function(){
      var o=n.classList.toggle('open');
      b.setAttribute('aria-expanded',o);
    });
  }
  // Scroll reveal via IntersectionObserver
  var rvs=document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && rvs.length){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },{threshold:0.15});
    rvs.forEach(function(el){io.observe(el)});
  } else {
    rvs.forEach(function(el){el.classList.add('in')});
  }
})();