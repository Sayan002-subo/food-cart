function playVideo() {
    var video = document.getElementById("myVideo");
    var videoBox = document.getElementById("videoBox");
    var btn = document.querySelector(".play-btn");
  
    videoBox.style.display = "block"; // Show video box
  
    if (video.paused) {
      video.play();
      btn.textContent = "⏸️ Pause Video";
    } else {
      video.pause();
      btn.textContent = "▶️ Watch Video";
    }
  
    // Update button text if user manually pauses the video
    video.onpause = function () {
      btn.textContent = "▶️ Watch Video";
    };
  
    video.onplay = function () {
      btn.textContent = "⏸️ Pause Video";
    };
  }

////////select category ///////////
function showMenu(categoryId, clickedButton) {
  const tabs = document.querySelectorAll('.tab-button');
  const categories = document.querySelectorAll('.menu-category');

  // Remove active class from all buttons and sections
  tabs.forEach(tab => tab.classList.remove('active'));
  categories.forEach(section => section.classList.remove('active'));

  // Add active class to the selected section and button
  document.getElementById(categoryId).classList.add('active');
  clickedButton.classList.add('active');
}

////// count //////

// Select all counter 
/* const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
  const count = counter.querySelector('.count');
  const negative = counter.querySelector('.negative');
  const positive = counter.querySelector('.positive');

  negative.addEventListener("click", () => {
    const currentValue = parseInt(count.innerText);
    if (currentValue > 0) {
      count.innerText = currentValue - 1;
    }
  });

  positive.addEventListener("click", () => {
    const currentValue = parseInt(count.innerText);
    count.innerText = currentValue + 1;
  });
}); */


  let totalItems = 0;
  let totalPrice = 0;

  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  // Loop over all menu cards
  document.querySelectorAll(".menu-card").forEach(card => {
    const priceText = card.querySelector(".ruppes").textContent.trim();
    const price = parseFloat(priceText.replace("₹", ""));

    const countSpan = card.querySelector(".count");
    const plusBtn = card.querySelector(".positive");
    const minusBtn = card.querySelector(".negative");

    let itemCount = 0;

    plusBtn.addEventListener("click", () => {
      itemCount++;
      countSpan.textContent = itemCount;

      totalItems++;
      totalPrice += price;

      updateCart();
    });

    minusBtn.addEventListener("click", () => {
      if (itemCount > 0) {
        itemCount--;
        countSpan.textContent = itemCount;

        totalItems--;
        totalPrice -= price;

        updateCart();
      }
    });
  });

  function updateCart() {
    cartItems.textContent = totalItems;
    cartTotal.textContent = totalPrice.toFixed(2);
  }






/////Full size image 



  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const closeBtn = document.querySelector(".close");

  
  document.querySelectorAll('.about-img').forEach(img => {
    img.addEventListener('click', () => {
      modal.style.display = "block";
      modalImg.src = img.src; /////modalImg: This is the <img> tag inside your modal (big view area).
    });
  });

  
  closeBtn.onclick = function() {
    modal.style.display = "none";
  };

  
  modal.onclick = function(e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  }




  