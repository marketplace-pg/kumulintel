
document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.main-nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});}
  document.querySelectorAll('.nav-trigger').forEach(btn=>btn.addEventListener('click',()=>{const group=btn.closest('.nav-group');const open=group.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));}));
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  document.querySelectorAll('.enquiry-form').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(!form.reportValidity()) return;
      const data=new FormData(form);
      const subject=encodeURIComponent('Kumul InTeL website enquiry');
      const body=encodeURIComponent([...data.entries()].map(([k,v])=>`${k}: ${v}`).join('\n'));
      const email=form.dataset.email||'';
      if(!email||email.includes('example')){form.querySelector('.form-status').textContent='The corporate enquiry email must be configured before this form can be used.';return;}
      form.querySelector('.form-status').textContent='Your email application should open with the enquiry prepared. Review it before sending.';
      window.location.href=`mailto:${email}?subject=${subject}&body=${body}`;
    });
  });
});
