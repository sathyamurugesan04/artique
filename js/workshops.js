/**
 * Artique — Workshops Interactive Logic & Data
 */

const WORKSHOP_DATA = [
  {
    title: "Intro to Weaving",
    category: "Textiles",
    instructor: "Maya Chen",
    duration: "2 hours",
    price: "$45",
    location: "Downtown Studio",
    src: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&h=600&q=80"
  },
  {
    title: "Wheel Throwing Basics",
    category: "Pottery",
    instructor: "James Okafor",
    duration: "3 hours",
    price: "$65",
    location: "Clay House",
    src: "https://static.vecteezy.com/system/resources/previews/040/747/196/non_2x/female-potter-in-apron-making-shape-of-clay-vase-on-spinning-pottery-tool-in-ceramic-workshop-photo.jpg",
  },
  {
    title: "Terracotta Clay Hand-Building",
    category: "Terracotta",
    instructor: "Local Artisans",
    duration: "3 hours",
    price: "$55",
    location: "Artique Studio",
    src: "https://i.ytimg.com/vi/yfRimbN05Xc/maxresdefault.jpg"
  },
  {
    title: "Live-Edge Woodworking",
    category: "Woodwork",
    instructor: "Craft Masters",
    duration: "4 hours",
    price: "$80",
    location: "The Timber Workshop",
    src: "https://www.plymouthliveedge.com/assets/New_England_wood_workshop_1779b259-FtPIjcly.png"
  },
  {
    title: "Modern Crochet & Stitching",
    category: "Crochet",
    instructor: "Local Makers",
    duration: "2 hours",
    price: "$40",
    location: "Community Craft Hub",
    src: "https://images.squarespace-cdn.com/content/v1/53abab82e4b0e63cc7c4bd07/1464924859295-MGQKCPNL724SIYRCFDY1/Beginner%20Crochet%20Workshop%20-%20The%20Corner%20Store%20Gallery%2C%20Orange%20NSW%2C%20photograph%20by%20Madeline%20Young"
  },
  {
    title: "Hand-Poured Soy Candle Making",
    category: "Candle Making",
    instructor: "Aroma Artisans",
    duration: "2 hours",
    price: "$50",
    location: "The Scent Lab",
    src: "https://static.vecteezy.com/system/resources/previews/040/747/196/non_2x/female-potter-in-apron-making-shape-of-clay-vase-on-spinning-pottery-tool-in-ceramic-workshop-photo.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".workshop-clickable-card");
  const workshopSelectField = document.querySelector("select[name='workshop']") || document.getElementById("workshopSelect") || document.getElementById("workshop") || document.querySelector("select");

  if (cards.length > 0 && workshopSelectField) {
    cards.forEach(card => {
      card.addEventListener("click", () => {
        // Reset borders on all cards
        cards.forEach(c => c.style.borderColor = "transparent");

        // Highlight current clicked card with Artique theme color
        card.style.borderColor = "#c45c3e";

        // Get value from data attribute
        const workshopTitle = card.getAttribute("data-workshop-title");

        // Loop through select options and match text content or value
        for (let i = 0; i < workshopSelectField.options.length; i++) {
          if (workshopSelectField.options[i].text.toLowerCase().includes(workshopTitle.toLowerCase()) ||
            workshopSelectField.options[i].value.toLowerCase().includes(workshopTitle.toLowerCase())) {
            workshopSelectField.selectedIndex = i;

            // Dispatch change event to trigger any reactive calculations or validation on the form
            workshopSelectField.dispatchEvent(new Event('change'));
            break;
          }
        }
      });
    });
  }
});
