//----------------------------- ProductView-----------------------------
export class ProductView extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }
  //---------------------------------------
  createTableHeader() {
    const tableHeaderSection = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const productNameHeader = document.createElement("th");
    const priceNameHeader = document.createElement("th");
    const actionNameHeader = document.createElement("th");

    productNameHeader.textContent = "Product name";
    priceNameHeader.textContent = "Price";
    actionNameHeader.textContent = "Action";

    headerRow.appendChild(productNameHeader);
    headerRow.appendChild(priceNameHeader);
    headerRow.appendChild(actionNameHeader);
    tableHeaderSection.appendChild(headerRow);
    return tableHeaderSection; //nødvendig for at refresh skal få tilbake tabelloverskriften
  }

  //---------------------------------------
  createActionCell(product) {
    const productActionCell = document.createElement("td");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    editButton.classList.add("edit-button");
    deleteButton.classList.add("delete-button");

    editButton.textContent = "Edit";
    deleteButton.textContent = "Delete";

    productActionCell.appendChild(editButton);
    productActionCell.appendChild(deleteButton);

    editButton.addEventListener("click", (evt) => {
      const editProduct = new CustomEvent("editproduct", {
        detail: product,
      });
      this.dispatchEvent(editProduct);
    });

    deleteButton.addEventListener("click", (evt) => {
      const deleteProduct = new CustomEvent("deleteproduct", {
        detail: product,
      });
      this.dispatchEvent(deleteProduct);
    });
    return productActionCell;
  }

  //-----------------------------------------
  createProductRow(product) {
    const productRow = document.createElement("tr");
    const productNameCell = document.createElement("td");
    const productPriceCell = document.createElement("td");

    productNameCell.textContent = product.name;
    productPriceCell.textContent = "kr " + product.price + ",-";

    productRow.appendChild(productNameCell);
    productRow.appendChild(productPriceCell);
    productRow.appendChild(this.createActionCell(product)); //henter delete og edit

    return productRow;
  }

  //-----------------------------------------
  createAddProductButton() {
    const addProductButton = document.createElement("button");
    addProductButton.textContent = "Add product";

    addProductButton.addEventListener("click", (evt) => {
      const addProdEvent = new CustomEvent("showaddproduct", {
        composed: true,
        bubbles: true,
      });
      this.shadow.dispatchEvent(addProdEvent);
    });
    return addProductButton;
  }

  //-----------------------------------------
  refresh(data) {
    if (!data) {
      return;
    } //if an error is catched in api_service

    this.shadow.replaceChildren();

    const styleLink = document.createElement("link"); //plasseres her fordi replacechildren fjerner css
    styleLink.rel = "stylesheet";
    styleLink.href = "./admin.css";
    this.shadow.appendChild(styleLink);

    const productTable = document.createElement("table");
    const productTableBody = document.createElement("tbody");

    productTable.appendChild(this.createTableHeader());
    productTable.appendChild(productTableBody);

    this.shadow.appendChild(this.createAddProductButton());
    this.shadow.appendChild(productTable);

    data.forEach((product) => {
      productTableBody.appendChild(this.createProductRow(product)); //henter produkt radene
    });
  }
}

//----------------------------- ProductForm-----------------------------
export class ProductForm extends HTMLElement {
  constructor() {
    super();

    this.formMode = "add";

    this.shadow = this.attachShadow({ mode: "open" });
    const styleLink = document.createElement("link");
    styleLink.rel = "stylesheet";
    styleLink.href = "./admin.css";
    this.shadow.appendChild(styleLink);

    const formHeading = document.createElement("h2");
    const line = document.createElement("hr");
    const productForm = document.createElement("form");

    formHeading.textContent = "Add product";
    productForm.id = "theForm";

    const nameLabel = document.createElement("label");
    const nameInput = document.createElement("input");
    const priceLabel = document.createElement("label");
    const priceInput = document.createElement("input");
    const categoryLabel = document.createElement("label");
    const categoryInput = document.createElement("input");
    const headingLabel = document.createElement("label");
    const headingInput = document.createElement("input");
    const descriptionLabel = document.createElement("label");
    const descriptionInput = document.createElement("textarea");
    const stockLabel = document.createElement("label");
    const stockInput = document.createElement("input");
    const imageLabel = document.createElement("label");
    const imageInput = document.createElement("input");

    nameLabel.htmlFor = "productName";
    nameLabel.textContent = "Product name";
    nameInput.name = "name";
    nameInput.id = "productName";
    nameInput.type = "text";
    nameInput.required = true;

    priceLabel.htmlFor = "productPrice";
    priceLabel.textContent = "Price";
    priceInput.name = "price";
    priceInput.id = "productPrice";
    priceInput.type = "number";
    priceInput.min = "0";
    priceInput.step = "0.01";

    categoryLabel.htmlFor = "categoryId";
    categoryLabel.textContent = "Category ID";
    categoryInput.name = "catID";
    categoryInput.id = "categoryId";
    categoryInput.type = "number";
    categoryInput.min = "1";
    categoryInput.max = "7";

    headingLabel.htmlFor = "productHeading";
    headingLabel.textContent = "Heading";
    headingInput.name = "heading";
    headingInput.id = "productHeading";
    headingInput.type = "text";

    descriptionLabel.htmlFor = "productDescription";
    descriptionLabel.textContent = "Description";
    descriptionInput.name = "description";
    descriptionInput.id = "productDescription";
    descriptionInput.rows = 3;

    stockLabel.htmlFor = "stock";
    stockLabel.textContent = "Stock";
    stockInput.name = "stock";
    stockInput.id = "stock";
    stockInput.type = "number";
    stockInput.min = "0";
    stockInput.step = "1";

    imageLabel.htmlFor = "productImage";
    imageLabel.textContent = "Image";
    imageInput.name = "img_file";
    imageInput.id = "productImage";
    imageInput.type = "file";
    imageInput.accept = ".png, .jpg, .jpeg";

    productForm.appendChild(nameLabel);
    productForm.appendChild(document.createElement("br"));
    productForm.appendChild(nameInput);
    productForm.appendChild(document.createElement("br"));

    productForm.appendChild(priceLabel);
    productForm.appendChild(document.createElement("br"));
    productForm.appendChild(priceInput);
    productForm.appendChild(document.createElement("br"));

    productForm.appendChild(categoryLabel);
    productForm.appendChild(document.createElement("br"));
    productForm.appendChild(categoryInput);
    productForm.appendChild(document.createElement("br"));

    productForm.appendChild(headingLabel);
    productForm.appendChild(document.createElement("br"));
    productForm.appendChild(headingInput);
    productForm.appendChild(document.createElement("br"));

    productForm.appendChild(descriptionLabel);
    productForm.appendChild(document.createElement("br"));
    productForm.appendChild(descriptionInput);
    productForm.appendChild(document.createElement("br"));

    productForm.appendChild(stockLabel);
    productForm.appendChild(document.createElement("br"));
    productForm.appendChild(stockInput);
    productForm.appendChild(document.createElement("br"));

    productForm.appendChild(imageLabel);
    productForm.appendChild(document.createElement("br"));
    productForm.appendChild(imageInput);
    productForm.appendChild(document.createElement("br"));

    this.createFormButtons(productForm);

    this.shadow.appendChild(formHeading);
    this.shadow.appendChild(line);
    this.shadow.appendChild(productForm);

    const theForm = this.shadow.querySelector("#theForm");

    theForm.addEventListener("submit", (evt) => {
      this.handleFormSubmit(evt, theForm);
    });
  }

  //-----------------------------------------
  createFormButtons(productForm) {
    const cancelButton = document.createElement("button");
    const submitButton = document.createElement("input");

    cancelButton.type = "button";
    cancelButton.id = "cancelAddProduct";
    cancelButton.textContent = "Cancel";

    submitButton.type = "submit";
    submitButton.value = "Add product";

    productForm.appendChild(document.createElement("hr"));
    productForm.appendChild(cancelButton);
    productForm.appendChild(submitButton);

    this.shadow
      .querySelector("#cancelAddProduct")
      .addEventListener("click", (evt) => {
        theForm.reset();
        this.dispatchEvent(new CustomEvent("canceladdproduct"));
      });
  }

  //-----------------------------------------
  handleFormSubmit(evt, theForm) {
    evt.preventDefault();

    const formData = new FormData(theForm);

    if (this.formMode === "edit") {
      formData.append("id", this.selectedProduct.id);
      const updateProduct = new CustomEvent("updateproduct");
      updateProduct.productForm = formData;
      this.dispatchEvent(updateProduct);
    } else {
      const addProdEvent = new CustomEvent("addproduct", {
        composed: true,
        bubbles: true,
      });
      addProdEvent.productForm = formData;
      this.dispatchEvent(addProdEvent);
    }
  }

  //-----------------------------------------
  prepareEdit(product) {
    this.formMode = "edit";
    this.selectedProduct = product;
    const editFormHeading = this.shadow.querySelector("h2");
    editFormHeading.textContent = "Edit product - " + product.name;
    this.shadow.querySelector("#productName").value = product.name;
    this.shadow.querySelector("#productPrice").value = product.price;
    this.shadow.querySelector("#categoryId").value = product.catId;
    this.shadow.querySelector("#productHeading").value = product.descr;
    this.shadow.querySelector("#productDescription").value =
      product.description;
    this.shadow.querySelector("#stock").value = product.stock;
    this.shadow.querySelector('input[type="submit"]').value = "Save changes";
  }

  //-----------------------------------------
  prepareAdd() {
    this.formMode = "add";
    this.selectedProduct = null;
    const editFormHeading = this.shadow.querySelector("h2");
    editFormHeading.textContent = "Add Product";
    this.shadow.querySelector("#theForm").reset();
    this.shadow.querySelector('input[type="submit"]').value = "Add product";
  }

  //-----------------------------------------
  resetForm() {
    this.shadow.querySelector("#theForm").reset();
  }
}
customElements.define("product-view", ProductView);
customElements.define("product-form", ProductForm);
