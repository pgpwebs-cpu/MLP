
document.addEventListener("DOMContentLoaded",()=>{
  const year=document.querySelectorAll("[data-year]");
  year.forEach(e=>e.textContent=new Date().getFullYear());
  const form=document.querySelector("#quote-form");
  if(form){
    form.addEventListener("submit",e=>{
      e.preventDefault();
      alert("Thank you. Your enquiry form is ready to be connected to the company's email/WhatsApp service.");
    });
  }
});
