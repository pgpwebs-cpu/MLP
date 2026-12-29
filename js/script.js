document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
  const form=document.querySelector("#quote-form");
  if(form){
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const fields=form.querySelectorAll("input, select, textarea");
      const labels=["Name","Company","Phone / WhatsApp","Email","Service","Requirement"];
      const lines=["Hello MLP Technical Services, I would like to request a quote."];
      fields.forEach((field,i)=>{if(field.value.trim()) lines.push(labels[i]+": "+field.value.trim());});
      window.location.href="https://wa.me/971567230332?text="+encodeURIComponent(lines.join("\n"));
    });
  }
});
