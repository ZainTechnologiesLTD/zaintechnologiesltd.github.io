// Local navigation aid. Only predefined replies are rendered and no history is persisted.
(() => {
  const chat=document.querySelector('#zainbot-chat');
  const open=document.querySelector('#zainbot-toggle');
  if(!chat||typeof chat.showModal!=='function')return;
  const log=chat.querySelector('#zainbot-messages');
  const input=chat.querySelector('#zainbot-input');
  const topics=[
    [/demo|walkthrough|tour/i,'Tell us which departments and workflows you want to see. We can plan a ZAIN HMS walkthrough with sample data.','Request a walkthrough','/contact.html?interest=healthcare#enquiries'],
    [/price|pricing|cost|quote|budget/i,'The scope, number of sites, integrations and support requirements affect the quote. Share a short project brief for an estimate.','Prepare an enquiry','/contact.html#enquiries'],
    [/contact|phone|email|address|reach/i,'Our registered office is in Dhaka, Bangladesh. Contact the team at zainit.bd@gmail.com.','Contact Zain','/contact.html'],
    [/hms|patient|clinic|hospital|healthcare/i,'ZAIN HMS connects patient registration, clinical review, laboratory, pharmacy, billing and reporting.','Explore ZAIN HMS','/#product'],
    [/infrastructure|network|cyber|secur|hosting|cloud|devops|firewall/i,'We work on network design, cloud infrastructure, monitoring, deployment automation and managed operations.','Infrastructure services','/services.html#infrastructure'],
    [/support|sla|maintenance|backup/i,'Managed support can cover monitoring, backups and incident response. Hours and escalation procedures are agreed for each project.','Ask about support','/contact.html?interest=managed-services#enquiries'],
    [/analytics|\bai\b|machine learning|data platform/i,'We develop data pipelines, analytics and AI-assisted workflows. The design starts with who can access the data and who reviews results.','Data services','/services.html#ai-analytics'],
    [/how long|timeline|integrat|industry|industries/i,'Scope, integrations and rollout constraints all affect delivery. See our answers about project planning and the sectors we work with.','Frequently asked questions','/#faq-heading'],
    [/job|career|hiring|partnership/i,'Contact the team directly about careers or a potential partnership.','Direct enquiries','/contact.html#direct'],
    [/service|software|develop|product|consult|hello|\bhi\b/i,'We develop applications, set up infrastructure and security operations, and provide data engineering, consulting and training.','All services','/services.html']
  ];
  function answer(text) {
    const [,response,label,url]=topics.find(([pattern])=>pattern.test(text))||
      [null,'I can answer questions about services, ZAIN HMS, pricing and support. For other questions, please contact the team.','Contact Zain','/contact.html'];
    const question=document.createElement('p');
    question.className='visitor';
    question.textContent=text;
    const reply=document.createElement('p');
    const link=document.createElement('a');
    link.className='line-link';
    link.href=url;
    link.textContent=label+' →';
    reply.append(response,' ',link);
    log.append(question,reply);
    while(log.childElementCount>21)log.children[1].remove();
    log.scrollTop=log.scrollHeight;
  }
  open.hidden=false;
  open.addEventListener('click',()=>chat.showModal());
  chat.querySelector('#zainbot-close').addEventListener('click',()=>chat.close());
  chat.querySelectorAll('[data-action]').forEach(button=>{
    button.addEventListener('click',()=>answer(button.textContent.trim()));
  });
  chat.querySelector('#ask-form').addEventListener('submit',event=>{
    event.preventDefault();
    const text=input.value.trim();
    if(!text)return;
    answer(text);
    input.value='';
    input.focus();
  });
})();
