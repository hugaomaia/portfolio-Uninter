//Destacar link ativo no menu com base na URL atual.
(function highlightActiveLink(){
  //Obtém o caminho atual (ex.: "/portfolio.html")
  var path = location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".site-nav a");
  links.forEach(function(a){
    var href = a.getAttribute("href");
    if(href === path){ a.classList.add("active"); }
  });
})();

//Menu responsivo: alterna visibilidade no mobile.
(function mobileMenu(){
  var btn = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".site-nav");
  if(!btn || !nav) return;
  btn.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
})();

  //Formulário de contato: cancelar envio e exibir mensagem de sucesso.
  (function contactForm(){
  var form = document.getElementById("contact-form");
  if(!form) return;

  form.addEventListener("submit", function(ev){
    ev.preventDefault(); //Impede o envio real
    //Validação simples de campos vazios
    var nome = form.nome.value.trim();
    var email = form.email.value.trim();
    var msg = form.mensagem.value.trim();
    if(!nome || !email || !msg){
      alert("Por favor, preencha todos os campos.");
      return;
    }
    //Feedback meramente ilustrativo
    alert("Mensagem enviada!");
    form.reset();
  });
})();
