const hamburger = document.querySelector("#hamburger");
const navOverlay = document.querySelector("#navOverlay");
const closeBtn = document.querySelector("#closeBtn");
const drop1 = document.querySelector("#drop1");
const drop2 = document.querySelector("#drop2");
const drop3 = document.querySelector("#drop3");

// this code is for hamburger

hamburger.addEventListener("click", () => {
  navOverlay.classList.add("show");
  hamburger.classList.add("remove");
});

closeBtn.addEventListener("click", () => {
  navOverlay.classList.remove("show");
  hamburger.classList.remove("remove");
});

//  close overlay if user clicks outside white menu
navOverlay.addEventListener("click", (e) => {
  if (e.target === navOverlay) {
    navOverlay.classList.remove("show");
    hamburger.classList.remove("remove");
  }
});

// this code is for dropdown in mobile navbar

drop1.addEventListener("click", () => {
  let links1 = document.querySelector(".mobile_dropdown_content1");
  links1.classList.toggle("show");
  drop1.classList.toggle("rotate");
});
drop2.addEventListener("click", () => {
  let links2 = document.querySelector(".mobile_dropdown_content2");
  links2.classList.toggle("show");
  drop2.classList.toggle("rotate");
});
drop3.addEventListener("click", () => {
  let links3 = document.querySelector(".mobile_deepdropdown_content");
  links3.classList.toggle("show");
  drop3.classList.toggle("rotate");
});

//navbar active class color changing code
// Select all anchor (<a>) tags inside .navlinks (main navbar links)
const links = document.querySelectorAll(".navlinks a");

// Get the current page file name from the URL
// Example URL: http://localhost/about.html
// window.location.pathname → "/about.html"
// .split("/").pop() → "about.html"
const currentPage = window.location.pathname.split("/").pop();

// Loop through all navbar links
links.forEach((link) => {
  // Compare each link's href with the current page name
  // link.getAttribute("href") gives the value like "about.html"
  if (link.getAttribute("href") === currentPage) {
    // If match found → add the "active" class to highlight it
    link.classList.add("active");
  }
});

//dynamic number increment code

function increment(element, target, duration = 3000) {
  let counter = 0;
  const stepTime = 10;
  const step = target / (duration / stepTime);

  const interval = setInterval(() => {
    if (counter >= target) {
      clearInterval(interval);
      element.textContent = target.toLocaleString();
    } else {
      counter += step;
      element.textContent = Math.trunc(counter).toLocaleString();
    }
  }, stepTime);
}

// Observe counters
const counters = [
  { el: document.querySelector("#inc1"), value: 2847 },
  { el: document.querySelector("#inc2"), value: 1500 },
  { el: document.querySelector("#inc3"), value: 120 },
  { el: document.querySelector("#inc4"), value: 2800 },
  { el: document.querySelector("#inc5"), value: 95 },
  { el: document.querySelector("#inc6"), value: 24 },
  { el: document.querySelector("#inc7"), value: 94 },
  { el: document.querySelector("#inc8"), value: 1800 },
  { el: document.querySelector("#inc9"), value: 24 },
  { el: document.querySelector("#inc10"), value: 2850 },
  { el: document.querySelector("#inc11"), value: 98 },
  { el: document.querySelector("#inc12"), value: 35 },
  { el: document.querySelector("#inc13"), value: 127 },
  { el: document.querySelector("#inc14"), value: 2500 },
  { el: document.querySelector("#inc15"), value: 98 },
  { el: document.querySelector("#inc16"), value: 45 },
  { el: document.querySelector("#inc17"), value: 2.5 },
  { el: document.querySelector("#inc18"), value: 150 },
  { el: document.querySelector("#inc19"), value: 45 },
  { el: document.querySelector("#inc20"), value: 5 },
];

//this code is for increment starts when it is in viewport

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = counters.find((c) => c.el === entry.target);
        if (counter) increment(counter.el, counter.value);
        observer.unobserve(entry.target); // run once per counter
      }
    });
  },
  { threshold: 0.5 } // start when 50% visible
);

// attach observer
// counters.forEach((c) => counterObserver.observe(c.el));

counters.forEach((c) => {
  if (c.el) counterObserver.observe(c.el);
});

//this code is for animatiion onscroll

const animatedElements = document.querySelectorAll(".animate-on-scroll");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add animation class once
        entry.target.classList.add("animate");
        observer.unobserve(entry.target); // stop watching to prevent retriggering
      }
    });
  },
  { threshold: 0.3 }
);

animatedElements.forEach((el) => observer.observe(el));

//code for slider

const left = document.querySelector(".left-arrow");
const right = document.querySelector(".right-arrow");
const slider = document.querySelector(".testimonials_container_slider_wrapper");
const slides = document.querySelectorAll(".testimonial_slides");
const length = slides.length;
let slideNumber = 1;

if (left && right && slider) {
  const nextSlide = () => {
    slider.style.transform = `translateX(-${slideNumber * 25}%)`;
    slideNumber++;
  };
  const getfirstSlide = () => {
    slider.style.transform = `translateX(0%)`;
    slideNumber = 1;
  };
  const prevSlide = () => {
    slider.style.transform = `translateX(-${(slideNumber - 2) * 25}%)`;
    slideNumber--;
  };
  const getlastSlide = () => {
    slider.style.transform = `translateX(-${(length - 1) * 25}%)`;
    slideNumber = length;
  };

  right.addEventListener("click", () => {
    slideNumber < length ? nextSlide() : getfirstSlide();
  });

  left.addEventListener("click", () => {
    slideNumber > 1 ? prevSlide() : getlastSlide();
  });

  setInterval(() => {
    slideNumber < length ? nextSlide() : getfirstSlide();
  }, 7000);
}

//grid view list view code for properties page
const toggleBtn = document.querySelector(".list_view");
const toggleBtn2 = document.querySelector(".grid_view");

const productContainer = document.querySelector(
  ".properties_page_left_container"
);

if (toggleBtn && toggleBtn2 && productContainer) {
  toggleBtn.addEventListener("click", () => {
    productContainer.classList.remove(
      "properties_page_left_container_grid_view"
    );
    productContainer.classList.add("properties_page_left_container_list_view");
  });

  toggleBtn2.addEventListener("click", () => {
    productContainer.classList.remove(
      "properties_page_left_container_list_view"
    );
    productContainer.classList.add("properties_page_left_container_grid_view");
  });
}

// code for img zooming in property details page

const zoomBox = document.querySelector(
  ".property_details_conatiner1_left_main_img"
);
if (zoomBox) {
  const img_zooming = zoomBox.querySelector("img");

  if (img_zooming) {
    zoomBox.addEventListener("mousemove", function (e) {
      if (e.target.classList.contains("no_zoom")) {
        img_zooming.style.transform = "scale(1)";
        img_zooming.style.transformOrigin = "center center";
        return;
      }
      const rect = zoomBox.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      img_zooming.style.transformOrigin = `${x}px ${y}px`;
      img_zooming.style.transform = "scale(2)"; // zoom level
    });

    zoomBox.addEventListener("mouseleave", function () {
      img_zooming.style.transform = "scale(1)";
      img_zooming.style.transformOrigin = "center center";
    });
  }
}

// code for img slider in property details page

const mainImg = document.querySelector("#main_img_for_zoom");

if (mainImg) {
  const thumbnails = document.querySelectorAll(
    ".property_details_conatiner1_left_img_container_img "
  );

  // starting with first img which is at zero index
  let currentIndex = 0;

  function setActiveBorder(index) {
    thumbnails.forEach((img) => img.classList.remove("active-thumb"));
    thumbnails[index].classList.add("active-thumb");
  }

  setActiveBorder(currentIndex);

  //  When clicking thumbnail
  // thumb here is the img and index is the position of that img in thumbnails array

  thumbnails.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.querySelector("img").src;
      currentIndex = index;
      setActiveBorder(currentIndex);
    });
  });

  //  Left arrow logic

  document
    .querySelector(".property_details_conatiner1_left_main_img_arrows_left")
    .addEventListener("click", () => {
      currentIndex--;
      if (currentIndex < 0) {
        currentIndex = thumbnails.length - 1; //go to last img
      }
      mainImg.src = thumbnails[currentIndex].querySelector("img").src;
      setActiveBorder(currentIndex);
    });

  //  right arrow logic
  document
    .querySelector(".property_details_conatiner1_left_main_img_arrows_right")
    .addEventListener("click", () => {
      currentIndex++;
      if (currentIndex >= thumbnails.length) {
        currentIndex = 0; //go to first img
      }
      mainImg.src = thumbnails[currentIndex].querySelector("img").src;
      setActiveBorder(currentIndex);
    });
}
