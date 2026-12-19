(function initSubpageInteractions() {
  const cfg = window.MACARAZI_CONFIG || {};
  const contact = cfg.contact || {};
  const whatsappNumber = (contact.whatsapp || "2348137260008").replace(/[^\d]/g, "");
  const contactEmail = (contact.email || "macarazi369@gmail.com").trim();

  // Interactive FAQ Accordions
  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  // Form Submission Handlers (Consult -> WhatsApp, Sales -> Email + WhatsApp fallback)
  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    const mode = form.getAttribute("data-lead-form");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const firstName = name.split(" ")[0] || "there";

      const successBox = form.querySelector(".form-success");
      const heading = successBox ? successBox.querySelector("strong") : null;
      const body = successBox ? successBox.querySelector("p") : null;
      const waFallback = successBox ? successBox.querySelector("[data-wa-link]") : null;
      const submitBtn = form.querySelector('button[type="submit"]');
      const submitLabel = submitBtn ? submitBtn.querySelector("span") : null;
      const originalLabel = submitLabel ? submitLabel.textContent : "";

      if (mode === "consult") {
        const topicSelect = form.querySelector('select[name="topic"]');
        const topicText =
          topicSelect && topicSelect.selectedIndex > 0
            ? topicSelect.options[topicSelect.selectedIndex].text
            : String(data.get("topic") || "");
        const notes = String(data.get("notes") || "").trim();

        const message = [
          "Hi macarazi.com, I'd like to book a 1:1 Consultation.",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          `WhatsApp / Phone: ${phone}`,
          `Primary Focus: ${topicText}`,
          `Details: ${notes}`,
        ].join("\n");

        const waUrl = buildWhatsAppUrl(message);
        if (waFallback) waFallback.setAttribute("href", waUrl);
        if (heading) heading.textContent = `Opening WhatsApp, ${firstName}...`;
        if (body) {
          body.textContent =
            "Your 1:1 booking details are pre-filled. Tap send in WhatsApp to confirm your slot, or click the button below if it didn't open automatically.";
        }
        if (successBox) {
          successBox.classList.add("is-visible");
          successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }

        window.open(waUrl, "_blank", "noopener,noreferrer");
        form.reset();
        return;
      }

      if (mode === "sales") {
        const location = String(data.get("location") || "").trim();
        const tiktok = String(data.get("tiktok") || "").trim() || "N/A";
        const experience = String(data.get("experience") || "").trim();
        const salesKind = String(data.get("sales_kind") || "").trim() || "N/A";
        const closedDeal = String(data.get("closed_deal") || "").trim() || "N/A";
        const commissionOk = String(data.get("commission_ok") || "").trim();
        const pitchVideo = String(data.get("pitch_video") || "").trim() || "N/A";
        const firstFive = String(data.get("first_five") || "").trim();
        const whatsappObjection = String(data.get("whatsapp_objection") || "").trim();

        const waMessage = [
          "Hi macarazi.com, I'm applying for the 20% Commission Sales role.",
          "",
          `Full Name: ${name}`,
          `WhatsApp: ${phone}`,
          `Location: ${location}`,
          `TikTok: ${tiktok}`,
          `Previous Sales Experience: ${experience}`,
          `Kind of Sales Done: ${salesKind}`,
          `Closed Deal Example: ${closedDeal}`,
          `Comfortable with 20% Commission-Only: ${commissionOk}`,
          `Pitch Video: ${pitchVideo}`,
          `First 5 Restaurant Prospects Plan: ${firstFive}`,
          `WhatsApp Objection Response: ${whatsappObjection}`,
        ].join("\n");
        const waUrl = buildWhatsAppUrl(waMessage);
        if (waFallback) waFallback.setAttribute("href", waUrl);

        if (submitBtn) submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = "Submitting...";

        let emailSent = false;
        try {
          const response = await fetch(
            `https://formsubmit.co/ajax/${encodeURIComponent(contactEmail)}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                _subject: `New 20% Sales Application — ${name} (macarazi.com)`,
                _template: "table",
                "Full Name": name,
                "WhatsApp Number": phone,
                Location: location,
                TikTok: tiktok,
                "Previous Sales Experience": experience,
                "Kind of Sales Done": salesKind,
                "Closed Deal Example": closedDeal,
                "Comfortable with 20% Commission-Only": commissionOk,
                "Pitch Video": pitchVideo,
                "First 5 Restaurant Prospects Plan": firstFive,
                "WhatsApp Objection Response": whatsappObjection,
                "Privacy Consent": "Agreed",
              }),
            }
          );
          if (response.ok) {
            emailSent = true;
          }
        } catch (_) {
          emailSent = false;
        } finally {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = originalLabel;
        }

        if (emailSent) {
          if (heading) heading.textContent = `Thanks, ${firstName} — application sent!`;
          if (body) {
            body.textContent =
              "Your sales application has been sent to our team. We'll review your answers and reach out on WhatsApp if shortlisted.";
          }
          form.reset();
        } else {
          if (heading) heading.textContent = `Finish sending on WhatsApp, ${firstName}`;
          if (body) {
            body.textContent =
              "Click the button below to send your pre-filled application directly to our WhatsApp so we receive it immediately.";
          }
          window.open(waUrl, "_blank", "noopener,noreferrer");
        }

        if (successBox) {
          successBox.classList.add("is-visible");
          successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    });
  });
})();
