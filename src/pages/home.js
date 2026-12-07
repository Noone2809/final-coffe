import items from '../data/items.json';

export function renderHome() {
  let makerString = '';

  items.stuff.forEach((item) => {
    let itemString = `
      <div class="makerBox">
        <div class="saleBanner" style="background-color: ${item.saleBannerColor};">
          - ${item.saleBanner}
        </div>

        <div class="img-holder">
          <img src="${item['image-url']}" alt="${item.name}" />
        </div>

        <h3>${item.name}</h3>

        <div class="PriceArea">
          <div class="PriceHolder">
            <div class="PriceDiscount">
              $${(item.price - (item.discount * 1.5)).toFixed(2)}
            </div>
            <div class="OriginalPrice">
              $${item.price.toFixed(2)}
            </div>
          </div>
          <p>with Keurig® Starter Kit</p>
        </div>

        <div class="hr"></div>

        <div class="PriceArea">
          <div class="PriceHolder">
            <div class="PriceDiscount">
              $${(item.price - item.discount).toFixed(2)}
            </div>
            <div class="OriginalPrice">
              $${item.price.toFixed(2)}
            </div>
          </div>
          <p>Site deal: $${item.discount} off</p>
        </div>

        <div class="rating-area">
          <div class="stars">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>
          <div class="rating-numbers">${item.stars} | (${item.reviews})</div>
        </div>

        <div class="delivery">
          <i class="fa-regular fa-truck"></i> Free Shipping
        </div>

        <div class="compare">
          <input type="checkbox" name="compare" id="compare-${item.id}">
          <p>Compare</p>
        </div>

        <div id="${item.id}" class="buyNow">Buy Now</div>
      </div>
    `;

    makerString += itemString;
  });

  return `
    <div class="home-page">

      <div class="home-top-info">
        <div class="home-top-info-section">
          <p>LIMITED TIME</p>
          <p>K-Supreme® Gen 2 only $29.99 in a Keurig® Starter Kit</p>
          <p>Ends 12/8. <span>see details</span></p>
        </div>

        <div class="home-top-info-space"></div>

        <div class="home-top-info-section">
          <p>$10.49 per box on 1st Auto-Delivery Order</p>
          <p>Use code: JOYBREW</p>
          <p>Ends 12/16. <span>see details</span></p>
        </div>

        <div class="home-top-info-space"></div>

        <div class="home-top-info-section">
          <p>Up to 50% off Coffee Makers + Accessories</p>
          <p>Use code: CYBERBREWZ</p>
          <p>Ends 12/8. <span>see details</span></p>
        </div>

        <div class="home-top-info-space"></div>

        <div class="home-top-info-section">
          <p>$12.99 per box of 20-24ct K-Cup® pods</p>
          <p>Use code: BREWKCUP</p>
          <p>Ends 12/16. <span>see details</span></p>
        </div>
      </div>

      <div class="save">
        <img src="./images/1130cm-clpheader-desktop.webp" alt="Coffee maker sale" />
      </div>

      <div class="sort-settings">
        <div class="main-sort">
          <div class="sort-box">
            <p>Categories</p>
            <i class="fa-solid fa-chevron-down"></i>
          </div>

          <div class="sort-box">
            <p>Features</p>
            <i class="fa-solid fa-chevron-down"></i>
          </div>

          <div class="sort-box">
            <p>Brew Type</p>
            <i class="fa-solid fa-chevron-down"></i>
          </div>

          <div class="sort-box">
            <p>Reservoir</p>
            <i class="fa-solid fa-chevron-down"></i>
          </div>

          <div class="sort-box">
            <p>Commercial</p>
            <i class="fa-solid fa-chevron-down"></i>
          </div>

          <div class="sort-box">
            <p>Color</p>
            <i class="fa-solid fa-chevron-down"></i>
          </div>
        </div>

        <div class="more-sort">
          <p class="small">sort by</p>
          <p>Popularity (all time) <i class="fa-solid fa-chevron-down"></i></p>
        </div>
      </div>

      <div class="store-area">
        ${makerString}
      </div>

      <div class="home-bottom-info">
        <h1>Shop Coffee Makers</h1>

        <div class="home-bottom-info-buttons">
          <div class="home-bottom-button">Specialty Coffee Makers</div>
          <div class="home-bottom-button">Drip Coffee Makers</div>
          <div class="home-bottom-button">Budget-Friendly Coffee Makers</div>
          <div class="home-bottom-button">Space-Saving Coffee Makers</div>
        </div>

        <p>
          Find the right coffee maker for your daily routine. Whether you’re upgrading your current machine or buying your first brewer, Keurig® coffee makers are designed to make enjoying great coffee simple. With thoughtful features, reliable performance, and modern designs, today’s coffee makers help you brew with confidence every day.
        </p>

        <h2>Coffee Makers 101: Understanding Your Options</h2>

        <p>
          A coffee maker is more than just a kitchen appliance - it’s part of how you start your day, recharge in the afternoon, or wind down in the evening. Modern coffee makers are built for convenience, consistency, and flavor, making it easier than ever to enjoy coffee at home or at work.
        </p>

        <p>When choosing a coffee maker, consider:</p>

        <ul>
          <li>How much coffee you typically brew</li>
          <li>How much space you have on your countertop</li>
          <li>Features that make your routine easier, like quick brewing and easy cleanup</li>
        </ul>

        <p>
          If you already know the style you’re looking for, explore more specific options such as
          <a href="#">single serve coffee makers</a>,
          <a href="#">iced coffee makers</a>, or
          <a href="#">Smart Wi-Fi enabled coffee makers</a>.
        </p>

        <h2>Coffee Makers Designed for Everyday Convenience</h2>

        <p>
          Today’s coffee makers are designed to fit seamlessly into busy lifestyles. From compact footprints to intuitive controls, modern machines help you brew quickly without sacrificing taste. Many models are built with easy maintenance in mind, so
          <a href="#">keeping your coffee maker clean and running smoothly</a>
          is simple.
        </p>

        <h2>How to Choose the Best Coffee Maker for You</h2>

        <p>
          The best coffee maker is one that matches your habits and preferences. If you brew one cup at a time, prefer different cup sizes, or want added flexibility in how you enjoy your coffee, exploring different machine features can help you find the right fit.
        </p>

        <h2>Coffee Maker FAQs</h2>

        <span class="faq-question">What is the difference between coffee makers?</span>

        <p>
          Coffee makers vary in size, brewing style, and features. Some are designed for quick, individual cups, while others focus on flexibility and customization. Choosing the right one depends on how you like to brew and drink your coffee.
        </p>

        <span class="faq-question">How do I maintain my coffee maker?</span>

        <p>
          Regular cleaning and descaling help keep your coffee maker brewing at its best. Many machines have removable parts that are easy to wash, and routine maintenance supports long-term performance.
        </p>

        <span class="faq-question">How long do coffee makers last?</span>

        <p>
          With proper care and regular cleaning, a quality coffee maker can provide years of reliable brewing. Following recommended maintenance steps helps ensure consistent flavor and performance over time.
        </p>
      </div>

    </div>
  `;
}