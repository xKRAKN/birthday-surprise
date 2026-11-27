
const upload = document.getElementById("photoUpload");
const gallery = document.getElementById("gallery");

if (upload && gallery) {

  upload.addEventListener("change", event => {

    [...event.target.files].forEach((file, index) => {

      if (!file.type.startsWith("image/")) return;

      const reader = new FileReader();

      reader.onload = e => {

        const card = document.createElement("div");
        card.className = "photo-card";

        card.style.setProperty(
          "--tilt",
          `${(index % 3 - 1) * 1.5}deg`
        );

        const img = document.createElement("img");
        img.src = e.target.result;
        img.alt = "Birthday memory";

        const caption = document.createElement("div");
        caption.className = "caption";
        caption.textContent = "A lovely memory ♡";

        card.append(img, caption);
        gallery.appendChild(card);

      };

      reader.readAsDataURL(file);

    });

    upload.value = "";

  });

}
