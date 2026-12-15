const gallery = document.querySelector("#gallery");
const selectionStatus = document.querySelector("#selection-status");
const photoInput = document.querySelector("#photo-input");
const addPhotoButton = document.querySelector("#add-photo-button");
const photoCount = document.querySelector("#photo-count");

gallery.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const clickedItem = target.closest(".gallery-item");
  if (!clickedItem || !gallery.contains(clickedItem)) return;

  gallery.querySelector(".gallery-item.is-selected")?.classList.remove("is-selected");
  gallery.querySelectorAll(".gallery-item[aria-pressed='true']").forEach((item) => {
    item.setAttribute("aria-pressed", "false");
  });

  clickedItem.classList.add("is-selected");
  clickedItem.setAttribute("aria-pressed", "true");
  gallery.classList.add("has-selection");

  const caption = clickedItem.querySelector(".image-caption");
  selectionStatus.textContent = caption
    ? `${caption.textContent.trim().replace(/\s+/g, " ")} brought into focus.`
    : "Image brought into focus.";
});

addPhotoButton.addEventListener("click", () => {
  photoInput.click();
});

photoInput.addEventListener("change", () => {
  const files = Array.from(photoInput.files);
  if (files.length === 0) return;

  const imageFiles = files.filter((file) => file.type.startsWith("image/"));
  const fragment = document.createDocumentFragment();

  imageFiles.forEach((file) => {
    const title = file.name.replace(/\.[^.]+$/, "") || file.name;
    const card = document.createElement("button");
    card.type = "button";
    card.classList.add("gallery-item");
    card.setAttribute("aria-label", `Select uploaded photo: ${title}`);
    card.setAttribute("aria-pressed", "false");

    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.alt = `Uploaded photo: ${title}`;

    const shade = document.createElement("span");
    shade.classList.add("image-shade");

    const badge = document.createElement("span");
    badge.classList.add("selected-badge");
    badge.setAttribute("aria-hidden", "true");
    const badgeDot = document.createElement("span");
    badge.append(badgeDot, document.createTextNode(" SELECTED"));

    const caption = document.createElement("span");
    caption.classList.add("image-caption");
    const category = document.createElement("span");
    category.classList.add("image-category");
    category.textContent = "YOUR PHOTO";
    const imageTitle = document.createElement("span");
    imageTitle.classList.add("image-title");
    imageTitle.textContent = title;
    caption.append(category, imageTitle);

    card.append(image, shade, badge, caption);
    fragment.append(card);
  });

  gallery.append(fragment);
  photoCount.textContent = `/ ${gallery.querySelectorAll(".gallery-item").length}`;

  if (imageFiles.length === 0) {
    selectionStatus.textContent = "No supported image files were selected.";
  } else {
    const addedMessage = `${imageFiles.length} photo${imageFiles.length === 1 ? "" : "s"} added.`;
    const skippedCount = files.length - imageFiles.length;
    selectionStatus.textContent = skippedCount > 0
      ? `${addedMessage} ${skippedCount} unsupported file${skippedCount === 1 ? " was" : "s were"} skipped.`
      : `${addedMessage} Select a frame to bring it into focus.`;
  }

  photoInput.value = "";
});
