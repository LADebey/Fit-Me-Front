window.addEventListener("load", () => {
  const pictures = document.querySelectorAll("img");
  console.log(`[FIT-me] ${pictures.lenght} pictures found.`);

  pictures.forEach((pict, index) => {
    if (pict.width > 300) {
      console.log(`[Fit-Me] Potential product found : ${pict.src}`);
      addTryOnButton(pict);
    }
  });
});

function addTryOnButton(pict) {
  const btn = document.createElement("button");
  btn.innerText = "Try on";
  btn.className = "fit-me-button";

  Object.assign(btn.style, {
    position: "absolute",
    top: "10px",
    left: "10px",
    zIndex: "9999",
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
    fontWeight: "bold",
  });

  if (pict.parentElement) {
    pict.parentElement.style.position = "relative";
    pict.parentElement.appendChild(btn);
  }

  btn.onClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    alert("Pitcure send to process : " + pict.src);
  };
}
