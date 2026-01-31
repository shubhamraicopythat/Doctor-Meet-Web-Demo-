document.addEventListener("DOMContentLoaded", () => {
  // Header Scroll Effect
  const nav = document.querySelector(".glass-nav");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.style.background = "rgba(255, 255, 255, 0.95)";
      nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
    } else {
      nav.style.background = "rgba(255, 255, 255, 0.8)";
      nav.style.boxShadow = "none";
    }
  });

  // Intersection Observer for Animations
  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // You might need to add a .visible class in CSS to actually trigger opacity 1 if distinct from .fade-in animation
        // But .fade-in has animation: fadeInUp.. which runs on load for Hero.
        // For other sections, we might want to toggle a class.
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements
  document.querySelectorAll(".service-card, .specialist-card").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
  });

  // Geolocation Feature
  const locateBtn = document.getElementById("locate-btn");
  const statusText = document.getElementById("location-status");
  const doctorsList = document.getElementById("doctors-list");

  locateBtn.addEventListener("click", () => {
    statusText.textContent = "Locating...";

    if (!navigator.geolocation) {
      statusText.textContent = "Geolocation is not supported by your browser.";
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        statusText.textContent = `Location found! Finding specialists near you...`; // (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`;

        // Simulate API delay
        setTimeout(() => {
          mockFindDoctors(latitude, longitude);
        }, 1500);
      },
      (error) => {
        statusText.textContent =
          "Unable to retrieve your location. Please allow location access.";
        console.error(error);
      },
    );
  });

  function mockFindDoctors(lat, long) {
    // Clear previous
    doctorsList.innerHTML = "";
    doctorsList.classList.remove("hidden");
    statusText.textContent = "Top 3 Doctors Nearest to You:";

    const mockDoctors = [
      {
        name: "Dr. A. Sharma",
        type: "Cardiologist",
        dist: "0.8 km",
        rating: 4.9,
      },
      {
        name: "Dr. B. Patel",
        type: "General Physician",
        dist: "1.2 km",
        rating: 4.7,
      },
      {
        name: "Dr. C. Williams",
        type: "Neurologist",
        dist: "2.5 km",
        rating: 5.0,
      },
    ];

    mockDoctors.forEach((doc, index) => {
      const card = document.createElement("div");
      card.className = "doctor-result-card";
      card.style.animationDelay = `${index * 0.2}s`;
      // Fixed: "Book" button now calls openModal with doctor's name
      card.innerHTML = `
                <div>
                    <h4 style="margin:0;">${doc.name}</h4>
                    <p style="font-size:0.9rem; color:#666;">${doc.type}</p>
                </div>
                <div style="text-align:right;">
                    <div style="font-weight:bold; color:var(--primary-color);">${doc.dist}</div>
                    <div style="font-size:0.8rem;"><i class="fas fa-star" style="color:#F59E0B"></i> ${doc.rating}</div>
                </div>
                <button onclick="openModal('${doc.name} - ${doc.type}')"
                    style="margin-left:1rem; padding:0.5rem 1rem; border:none; background:var(--secondary-color); color:white; border-radius:6px; cursor:pointer;">
                    Book
                </button>
            `;
      doctorsList.appendChild(card);
    });
  }

  // --- Modal Logic ---
  const modal = document.getElementById('booking-modal');
  const closeModalBtn = document.querySelector('.close-modal');
  const doctorInput = document.getElementById('doctor-select');
  const bookingForm = document.getElementById('booking-form');

  // Make openModal globally available for the onclick handlers in HTML strings
  window.openModal = function(doctorName = '') {
      if(doctorName) {
          doctorInput.value = doctorName;
          doctorInput.setAttribute('readonly', true);
      } else {
          doctorInput.value = '';
          doctorInput.removeAttribute('readonly');
      }
      modal.classList.remove('hidden');
      // Small timeout to allow removing 'hidden' before adding 'active' for transition
      setTimeout(() => modal.classList.add('active'), 10);
  };

  function closeModal() {
      modal.classList.remove('active');
      setTimeout(() => modal.classList.add('hidden'), 300); // Wait for transition
  }

  closeModalBtn.addEventListener('click', closeModal);

  // Close on click outside
  modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
  });

  // Handle Form Submit
  bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('patient-name').value;
      const date = document.getElementById('appointment-date').value;

      // Simulate sending data
      const btn = bookingForm.querySelector('.submit-btn');
      const originalText = btn.textContent;
      btn.textContent = "Booking...";
      btn.disabled = true;

      setTimeout(() => {
          alert(`Appointment Confirmed!\n\nPatient: ${name}\nDate: ${date}\n\nWe have sent a confirmation SMS to your phone.`);
          closeModal();
          bookingForm.reset();
          btn.textContent = originalText;
          btn.disabled = false;
      }, 1500);
  });

  // Attach openModal to main CTA buttons
  document.querySelectorAll('.cta-btn').forEach(btn => {
      btn.addEventListener('click', () => openModal());
  });

  // Attach openModal to Specialist Card 'Book' buttons (if we had them in HTML)
  // For this demo, let's add click listeners to the static specialist cards if we want them clickable
  // or just assume the user will use the main buttons.
  // Let's make the "Book Appointment" in nav work:
  const navBtn = document.querySelector('.nav-links .cta-btn') || document.querySelector('nav .cta-btn');
  if(navBtn) {
     navBtn.addEventListener('click', (e) => {
         e.preventDefault(); // prevent navigation if it's an anchor
         openModal();
     });
  }

});

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}
