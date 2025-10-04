// عرض القسم المختار
function showSection(sectionId) {
  const sections = document.querySelectorAll(".content-section");
  sections.forEach(sec => {
    sec.classList.remove("active");
  });

  document.getElementById(sectionId).classList.add("active");
}

// فتح الـ PDF داخل مودال
function openModal(pdfSrc) {
  const modal = document.getElementById("myModal");
  const modalPdf = document.getElementById("modalPdf");
  modal.style.display = "flex";
  modalPdf.src = pdfSrc + "#toolbar=0&navpanes=0&scrollbar=0";
}

// إغلاق المودال
function closeModal() {
  document.getElementById("myModal").style.display = "none";
  document.getElementById("modalPdf").src = "";
}

// إغلاق المودال عند الضغط خارج المحتوى
window.onclick = function(event) {
  const modal = document.getElementById("myModal");
  if (event.target === modal) {
    closeModal();
  }
}
