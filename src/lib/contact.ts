export function navigateToContact(subject?: string) {
  if (typeof window === "undefined") return;
  if (subject) {
    window.dispatchEvent(new CustomEvent("contact:prefill", { detail: subject }));
  }
  const target = document.getElementById("contact");
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  setTimeout(() => {
    const nameInput = document.getElementById("contact-name") as HTMLInputElement | null;
    nameInput?.focus({ preventScroll: true });
  }, 450);
}
