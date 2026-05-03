document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".carousel-panel"));
  const dots = carousel.querySelector(".carousel-dots");
  let active = 0;
  let timer = null;

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Показать слайд ${index + 1}`);
    dot.addEventListener("click", () => {
      setActive(index);
      restart();
    });
    dots.appendChild(dot);
  });

  const dotButtons = Array.from(dots.querySelectorAll("button"));

  function setActive(index) {
    active = index;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === active);
    });
    dotButtons.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === active);
    });
  }

  function restart() {
    if (timer) {
      window.clearInterval(timer);
    }
    timer = window.setInterval(() => {
      setActive((active + 1) % slides.length);
    }, 4200);
  }

  setActive(0);
  restart();
});

function initMap() {
  const mapNode = document.getElementById("yandex-map");

  if (!mapNode || !window.ymaps) {
    return;
  }

  window.ymaps.ready(() => {
    const points = [
      {
        coords: [47.224338, 39.723126],
        title: "Колючий",
        body: "10:00-22:00",
      },
      {
        coords: [47.226894, 39.729485],
        title: "Колючий",
        body: "10:00-22:00",
      },
    ];

    const map = new window.ymaps.Map(
      mapNode,
      {
        center: [47.2261, 39.7262],
        zoom: 15,
        controls: [],
      },
      {
        suppressMapOpenBlock: true,
      },
    );

    points.forEach((point) => {
      map.geoObjects.add(
        new window.ymaps.Placemark(
          point.coords,
          {
            balloonContentHeader: point.title,
            balloonContentBody: point.body,
          },
          {
            preset: "islands#redIcon",
          },
        ),
      );
    });

    map.behaviors.disable("scrollZoom");
  });
}

initMap();
