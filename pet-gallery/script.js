const main = document.getElementById("main");
const caption = document.getElementById("caption");
const toggle = document.getElementById("toggle");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(function (thumb) {
  thumb.addEventListener("click", function () {
    let id = thumb.getAttribute("data-id");
    main.setAttribute("src", "https://picsum.photos/id/" + id + "/700/450");
    main.setAttribute("alt", thumb.getAttribute("alt"));

    caption.textContent = thumb.getAttribute("alt");
    caption.removeAttribute("hidden");
    toggle.textContent = "Hide caption";
  });
});

toggle.addEventListener("click", function () {
  caption.toggleAttribute("hidden");
  toggle.textContent = caption.hasAttribute("hidden")
    ? "Hide caption"
    : "Show caption";
});

