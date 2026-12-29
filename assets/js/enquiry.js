// An enquiry stays on this page until the visitor opens or copies the draft.
(() => {
  const form=document.querySelector('#contact-form');
  const body=document.querySelector('#draft-body');
  const result=document.querySelector('#form-response');
  const counter=document.querySelector('#char-count');
  const link=document.querySelector('#draft-link');
  const status=document.querySelector('#copy-status');
  const {interest, message}=form.elements;
  const selection=new URLSearchParams(location.search).get('interest');
  if (Array.from(interest.options).some(option=>option.value===selection)) {
    interest.value=selection;
  }
  function refresh() {
    result.hidden=true;
    body.value='';
    link.href=form.action;
    counter.textContent=message.value.length+' / 2000';
    message.setCustomValidity(message.value && !message.value.trim()?'Enter a project overview.':'');
  }
  form.addEventListener('input',refresh);
  form.addEventListener('change',refresh);
  window.addEventListener('pageshow',refresh);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fields=Array.from(form.elements).filter(el=>el.name&&el.value.trim());
    const rows=fields.map(el=>{
      const value=el.selectedOptions?.[0]?.textContent || el.value.trim();
      return el.labels[0].textContent.replace(' *','')+': '+value;
    });
    if (form.elements.newsletter.checked)rows.push('Please also send information about company news and product updates.');
    const subject='Enquiry / '+interest.selectedOptions[0].textContent;
    body.value=rows.join('\n\n');
    const url=form.action+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.value.replaceAll('\n','\r\n'));
    // Some mail clients truncate long URIs. Keep the full text available to copy.
    link.hidden=url.length>1900;
    link.href=link.hidden?form.action:url;
    status.textContent=link.hidden?'This draft is long. Copy it to avoid mail app length limits.':'';
    result.hidden=false;
    result.querySelector('h3').focus();
  });
  document.querySelector('#copy-draft').addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(body.value);
      status.textContent='Draft copied.';
    } catch {
      body.focus();
      body.select();
      status.textContent='Use your device’s Copy command on the selected message.';
    }
  });
  document.querySelector('#composer').hidden=false;
  refresh();
})();
