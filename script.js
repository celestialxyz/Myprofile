// footer year
var year = document.getElementById("year");
year.textContent = new Date().getFullYear();

// if the photo or screenshot file isn't there yet, show text instead of a broken image
var photoImg = document.getElementById("photo-img");
var shotImg = document.getElementById("shot1-img");

function showPhotoText() {
  document.getElementById("photo").textContent = "KS";
}

function showShotText() {
  document.getElementById("shot1").textContent = "Screenshot here";
}

photoImg.onerror = showPhotoText;
shotImg.onerror = showShotText;

// the error may already have happened before this script ran
if (photoImg.complete && photoImg.naturalWidth === 0) {
  showPhotoText();
}
if (shotImg.complete && shotImg.naturalWidth === 0) {
  showShotText();
}
