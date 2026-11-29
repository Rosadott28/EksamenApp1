export class CheckoutView extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }
  //-----------------------------------------
  refresh(shippingMethods, cart, customer = null) {
    //null gjør at checkout også kan gjøres av gjest
    this.shadow.replaceChildren();

    const styleLink = document.createElement("link");
    styleLink.rel = "stylesheet";
    styleLink.href = "./user.css";
    this.shadow.appendChild(styleLink);

    const heading = document.createElement("h2");
    heading.classList.add("checkout-heading");
    heading.textContent = "Checkout";

    this.shadow.appendChild(heading);

    const customerForm = this.createCustomerForm(customer);
    this.shadow.appendChild(customerForm);

    const shippingSection = this.createShippingSection(shippingMethods);
    this.shadow.appendChild(shippingSection);

    const orderSummary = this.createOrderSummary(cart, shippingMethods);
    this.shadow.appendChild(orderSummary);

    const placeOrderButton = this.createPlaceOrderButton();
    this.shadow.appendChild(placeOrderButton);
  }

  //-----------------------------------------
  createCustomerForm(customer) {
    const form = document.createElement("form");
    form.classList.add("checkout-form");

    const heading = document.createElement("h3");
    heading.textContent = "Customer information";
    form.appendChild(heading);

    //---Name---
    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Full name: *";
    nameLabel.htmlFor = "customerName";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "customerName";
    nameInput.name = "customerName";
    nameInput.required = true;
    nameInput.value = customer?.full_name ?? "";

    form.appendChild(nameLabel);
    form.appendChild(nameInput);

    //---E-mail---
    const emailLabel = document.createElement("label");
    emailLabel.textContent = "Email: *";
    emailLabel.htmlFor = "customerEmail";

    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.id = "customerEmail";
    emailInput.name = "customerEmail";
    emailInput.required = true;
    emailInput.value = customer?.username ?? "";

    form.appendChild(emailLabel);
    form.appendChild(emailInput);

    //---phone number---
    const phoneLabel = document.createElement("label");
    phoneLabel.textContent = "Phone: ";
    phoneLabel.htmlFor = "customerPhone";

    const phoneInput = document.createElement("input");
    phoneInput.type = "tel";
    phoneInput.id = "customerPhone";
    phoneInput.name = "customerPhone";

    form.appendChild(phoneLabel);
    form.appendChild(phoneInput);

    //---Adress---
    const streetLabel = document.createElement("label");
    streetLabel.textContent = "Street: *";
    streetLabel.htmlFor = "customerStreet";

    const streetInput = document.createElement("input");
    streetInput.type = "text";
    streetInput.id = "customerStreet";
    streetInput.name = "customerStreet";
    streetInput.required = true;
    streetInput.value = customer?.street ?? ""; //Hvis verdien er null eller undefined, brukes "" i stedet + ferdigutfyller brukerinfo hvis logget inn.

    form.appendChild(streetLabel);
    form.appendChild(streetInput);

    //---ZIP code---
    const zipLabel = document.createElement("label");
    zipLabel.textContent = "Zip code: *";
    zipLabel.htmlFor = "customerZip";

    const zipInput = document.createElement("input");
    zipInput.type = "text"; //Et tekstfelt bevarer evt 0 i starten
    zipInput.id = "customerZip";
    zipInput.name = "customerZip";
    zipInput.required = true;
    zipInput.value = customer?.zipcode ?? "";

    form.appendChild(zipLabel);
    form.appendChild(zipInput);

    //---city---
    const cityLabel = document.createElement("label");
    cityLabel.textContent = "City: *";
    cityLabel.htmlFor = "customerCity";

    const cityInput = document.createElement("input");
    cityInput.type = "text";
    cityInput.id = "customerCity";
    cityInput.name = "customerCity";
    cityInput.required = true;
    cityInput.value = customer?.city ?? "";

    form.appendChild(cityLabel);
    form.appendChild(cityInput);

    //---country---
    const countryLabel = document.createElement("label");
    countryLabel.textContent = "Country: *";
    countryLabel.htmlFor = "customerCountry";

    const countryInput = document.createElement("input");
    countryInput.type = "text";
    countryInput.id = "customerCountry";
    countryInput.name = "customerCountry";
    countryInput.required = true;
    countryInput.value = customer?.country ?? "";

    form.appendChild(countryLabel);
    form.appendChild(countryInput);

    //--- info ---
    const requiredText = document.createElement("p");
    requiredText.textContent = "* Required fields";
    form.appendChild(requiredText);

    return form;
  }

  //-----------------------------------------
  createShippingSection(shippingMethods) {
    const section = document.createElement("section");
    section.classList.add("shipping-section");

    const heading = document.createElement("h3");
    heading.textContent = "Shipping method";

    section.appendChild(heading);

    shippingMethods.forEach((method) => {
      const label = document.createElement("label");

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "shippingMethod";
      radio.value = method.id; //gjør at vi senere kan sende riktig frakt-ID til API-et

      if (method.id === shippingMethods[0].id) {
        //den første fraktmetoden er valgt automatisk.
        radio.checked = true;
      }

      // Oppdaterer fraktprisen og totalsummen når kunden velger en annen fraktmetode
      radio.addEventListener("change", () => {
        const shippingText = this.shadow.querySelector(".shipping-price");
        const grandTotal = this.shadow.querySelector(".order-total");

        const productTotal = Number(
          this.shadow.querySelector(".products-total").dataset.total,
        );
        const shippingPrice = Number(method.price);

        shippingText.textContent = "Shipping: " + shippingPrice + " kr";
        grandTotal.textContent =
          "Total: " + (productTotal + shippingPrice) + " kr";
      });

      label.appendChild(radio);
      label.appendChild(
        document.createTextNode(
          " " + method.type + " - " + method.price + " kr",
        ),
      );

      section.appendChild(label);
    });

    return section;
  }

  //-----------------------------------------
  createOrderSummary(cart, shippingMethods) {
    const section = document.createElement("section");
    section.classList.add("order-summary");

    const heading = document.createElement("h3");
    heading.textContent = "Order summary";
    section.appendChild(heading);

    const productTotal = cart.reduce((sum, product) => {
      return sum + product.price * product.quantity;
    }, 0);

    const totalText = document.createElement("p");
    totalText.classList.add("products-total");
    totalText.dataset.total = productTotal;
    totalText.textContent = "Products total: " + productTotal + " kr";
    section.appendChild(totalText);

    const shippingPrice = Number(shippingMethods[0]?.price ?? 0); // Henter prisen på første fraktmetode som et tall, eller 0 hvis den mangler.

    const shippingText = document.createElement("p");
    shippingText.classList.add("shipping-price");
    shippingText.textContent = "Shipping: " + shippingPrice + " kr";
    section.appendChild(shippingText);

    const grandTotal = document.createElement("p");
    grandTotal.classList.add("order-total");
    grandTotal.textContent = "Total: " + (productTotal + shippingPrice) + " kr";
    section.appendChild(grandTotal);

    return section;
  }

  //-----------------------------------------
  createPlaceOrderButton() {
    const button = document.createElement("button");
    button.textContent = "Place order";
    button.classList.add("place-order-button");
    lt;
    button.addEventListener("click", () => {
      const form = this.shadow.querySelector(".checkout-form");

      if (!form.reportValidity()) {
        return;
      }

      const formData = new FormData(form);
      const customerData = Object.fromEntries(formData);

      const shippingOptions = this.shadow.querySelectorAll(
        'input[name="shippingMethod"]',
      );

      let selectedShipping = null;

      shippingOptions.forEach((option) => {
        if (option.checked) {
          selectedShipping = option;
        }
      });

      if (!selectedShipping) {
        alert("Please select a shipping method.");
        return;
      }

      const shippingId = Number(selectedShipping.value);

      this.dispatchEvent(
        new CustomEvent("placeOrder", {
          detail: {
            customerData: customerData,
            shippingId: shippingId,
          },
        }),
      );
    });

    return button;
  }
}

customElements.define("checkout-view", CheckoutView);
