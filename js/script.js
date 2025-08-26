document.getElementById("form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("respond").textContent = "Thanks for getting in touch! we will respond as soon as possible.";
    this.resizeTo();
})