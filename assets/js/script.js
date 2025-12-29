function relogio() {
  function criaHora(segundos) {
    const data = new Date(segundos * 1000);
    return data.toLocaleTimeString("pt-BR", {
      hour12: false,
      timeZone: "UTC",
    });
  }
  let segundos = 0;
  let timer;

  function iniciaRelogio() {
    timer = setInterval(function (event) {
      segundos++;
      relogio.innerHTML = criaHora(segundos);
    }, 1000);
  }

  document.addEventListener("click", function (e) {
    const el = e.target;
    if (el.classList.contains("zerar")) {
      clearInterval(timer);
      segundos = 0;
      relogio.innerHTML = "00:00:00";
      relogio.classList.remove("pausado");
    }
    if (el.classList.contains("pausar")) {
      clearInterval(timer);
      relogio.classList.add("pausado");
    }
    if (el.classList.contains("iniciar")) {
      relogio.classList.remove("pausado");
      clearInterval(timer);
      iniciaRelogio();
    }
  });
}
relogio();
