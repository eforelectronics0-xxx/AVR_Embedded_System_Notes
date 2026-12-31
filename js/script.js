// Interactive Notes - Embedded System Design
document.addEventListener('DOMContentLoaded', function(){
  // Dark mode
  var themeBtn = document.getElementById('themeBtn');
  var saved = localStorage.getItem('esd-theme');
  if(saved==='dark'){ document.documentElement.setAttribute('data-theme','dark'); if(themeBtn) themeBtn.textContent='☀️'; }
  if(themeBtn){ themeBtn.addEventListener('click', function(){
    var cur = document.documentElement.getAttribute('data-theme');
    if(cur==='dark'){ document.documentElement.removeAttribute('data-theme'); localStorage.setItem('esd-theme','light'); themeBtn.textContent='🌙'; }
    else{ document.documentElement.setAttribute('data-theme','dark'); localStorage.setItem('esd-theme','dark'); themeBtn.textContent='☀️'; }
  });}
  // Sidebar toggle
  var ham = document.getElementById('hamburger');
  var side = document.getElementById('sidebar');
  if(ham && side){ ham.addEventListener('click', function(){ side.classList.toggle('open'); }); }
  // Search filter
  var search = document.getElementById('searchBox');
  if(search){ search.addEventListener('input', function(){
    var q = search.value.toLowerCase();
    document.querySelectorAll('.side-link').forEach(function(el){
      el.style.display = el.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
    });
    document.querySelectorAll('.unit-group').forEach(function(g){
      var any = false;
      g.querySelectorAll('.side-link').forEach(function(el){ if(el.style.display!=='none') any=true; });
      g.style.display = any ? 'block' : 'none';
    });
  });}
  // Tabs Brief / Detailed
  var briefBtn = document.getElementById('briefBtn');
  var detailBtn = document.getElementById('detailBtn');
  var briefBox = document.getElementById('briefBox');
  var detailBox = document.getElementById('detailBox');
  function showBrief(){ if(briefBox) briefBox.style.display='block'; if(detailBox) detailBox.style.display='none'; if(briefBtn) briefBtn.classList.add('active'); if(detailBtn) detailBtn.classList.remove('active'); }
  function showDetail(){ if(briefBox) briefBox.style.display='none'; if(detailBox) detailBox.style.display='block'; if(detailBtn) detailBtn.classList.add('active'); if(briefBtn) briefBtn.classList.remove('active'); }
  if(briefBtn) briefBtn.addEventListener('click', showBrief);
  if(detailBtn) detailBtn.addEventListener('click', showDetail);
  // Copy code
  document.querySelectorAll('.copy-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var wrap = btn.closest('.code-wrap');
      var code = wrap ? wrap.querySelector('code') : null;
      if(code){ navigator.clipboard.writeText(code.innerText).then(function(){ btn.textContent='Copied ✓'; setTimeout(function(){btn.textContent='Copy';},1500); }); }
    });
  });
  // MCQ
  document.querySelectorAll('.mcq').forEach(function(mcq){
    var correct = mcq.getAttribute('data-correct');
    var fb = mcq.querySelector('.mcq-feedback');
    mcq.querySelectorAll('.opt').forEach(function(opt){
      opt.addEventListener('click', function(){
        mcq.querySelectorAll('.opt').forEach(function(o){ o.classList.remove('correct','wrong'); });
        if(opt.getAttribute('data-val')===correct){ opt.classList.add('correct'); if(fb){ fb.textContent='✓ Correct! Well done.'; fb.style.color='#16a34a'; } }
        else{ opt.classList.add('wrong'); if(fb){ fb.textContent='✗ Not correct. Try again — see Detailed Notes above.'; fb.style.color='#dc2626'; } }
      });
    });
  });
  // Mark complete + progress
  var doneKey = 'esd-done-';
  var pageId = document.body.getAttribute('data-page');
  var check = document.getElementById('markDone');
  function refreshDone(){
    var total = document.querySelectorAll('.side-link').length;
    var done = 0;
    document.querySelectorAll('.side-link').forEach(function(el){
      var id = el.getAttribute('data-id');
      if(id && localStorage.getItem(doneKey+id)==='1'){ el.classList.add('done'); done++; }
    });
    var fill = document.getElementById('progressFill');
    var txt = document.getElementById('progressText');
    if(fill && total>0){ var pct = Math.round(done/total*100); fill.style.width = pct+'%'; if(txt) txt.textContent = done+' / '+total+' topics completed ('+pct+'%)'; }
    if(check && pageId){ check.checked = localStorage.getItem(doneKey+pageId)==='1'; }
  }
  if(check && pageId){ check.addEventListener('change', function(){ localStorage.setItem(doneKey+pageId, check.checked?'1':'0'); refreshDone(); }); }
  refreshDone();
  // Back to top
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){ if(toTop){ toTop.style.display = window.scrollY>400 ? 'block':'none'; } });
  if(toTop){ toTop.addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); }); }
  // Print
  var printBtn = document.getElementById('printBtn');
  if(printBtn){ printBtn.addEventListener('click', function(){ window.print(); }); }
});
