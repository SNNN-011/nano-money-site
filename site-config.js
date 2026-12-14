// Tanggal berlaku diisi sekali saat penerbitan pertama disetujui. Jangan gunakan tanggal kunjungan.
const details = {
  privacyEmail: "admin@yasin-anr.my.id",
  effectiveDate: "14 Desember 2026",
  firestoreLocation: "asia-southeast2",
  aiProviders: "AI Cloud nonaktif pada versi ini",
  aiProcessingLocation: "Teks AI Lokal diolah di perangkat. Chat dan foto tidak dikirim ke gateway AI pada versi ini",
  gatewayLogRetention: "Tidak ada permintaan AI dari versi ini ke Cloudflare Worker, sehingga tidak ada log permintaan AI baru dari versi ini",
  aiProviderRetention: "Tidak ada pengiriman prompt, jawaban, atau foto dari versi ini kepada penyedia AI Cloud",
  diagnostics: "Pengumpulan Firebase Analytics dan Crashlytics dinonaktifkan secara bawaan. Remote Config tidak dapat mengaktifkan keduanya",
  supportRetention: "90 hari setelah permintaan selesai. Bila ada sengketa atau kewajiban hukum, bagian yang diperlukan disimpan sampai alasan itu berakhir",
};

const privacyEmail = details.privacyEmail.trim();
const validEmail = /^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(privacyEmail);
const ready = validEmail && /^\d{1,2} [A-Za-z]+ \d{4}$/.test(details.effectiveDate) && Object.values(details).every((value) => value.trim() !== "");

for (const element of document.querySelectorAll("[data-detail]")) {
  const field = element.dataset.detail;
  const value = field === "privacyEmail" ? (validEmail ? privacyEmail : "") : details[field]?.trim();
  if (value) element.textContent = value;
}

for (const link of document.querySelectorAll("[data-email-subject]")) {
  if (!validEmail) continue;
  link.href = "mailto:" + privacyEmail + "?subject=" + encodeURIComponent(link.dataset.emailSubject);
  link.hidden = false;
}

for (const notice of document.querySelectorAll("[data-missing-email]")) notice.hidden = validEmail;
for (const notice of document.querySelectorAll("[data-draft]")) notice.hidden = ready;
