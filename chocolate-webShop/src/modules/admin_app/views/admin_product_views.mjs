//----------------------------- ProductView-----------------------------
export class ProductView extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }

  //-----------------------------------------
  refresh(data) {
    if (!data) {
      return;
    } //if an error is catched in api_service

    this.shadow.replaceChildren();

    const addProductButton = document.createElement("button");
    const productTableStyle = document.createElement("style");
    const productTable = document.createElement("table");
    const productTableBody = document.createElement("tbody");
    const tableHeaderSection = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const productNameHeader = document.createElement("th");
    const priceNameHeader = document.createElement("th");
    const actionNameHeader = document.createElement("th");

    addProductButton.textContent = "Add product";
    productNameHeader.textContent = "Product name";
    priceNameHeader.textContent = "Price";
    actionNameHeader.textContent = "Action";
    productTableStyle.textContent = `
        .edit-button, .delete-button {
            border-radius: 999px;
            padding: 6px 14px;
            font-size: 14px;
            cursor: pointer;
            box-shadow: 0 3px 8px #00000020;
            }
            .edit-button {
            background-color: var(--ivory);
            border: 2px solid var(--powder);
            color: var(--powder);
        } 
            .delete-button {
            background-color: var(--ivory);
            border: 2px solid #B42318;
            color: #B42318 ;
        }
        :host {
                display: block;
                width: 100%;
            }

            table {
                width: 100%;
                border-collapse: collapse;
            }
            th {
                text-align: left;
                padding: 4px 8px;
            }
            td {
                padding: 4px 8px;
            }
          thead {
                background-color: var(--truffle);
                color: var(--ivory);
            }

            tbody tr:nth-child(odd) {
                background-color: var(--ivory);
            }

            tbody tr:nth-child(even) {
                background-color: var(--pearl);
            }`;

    headerRow.appendChild(productNameHeader);
    headerRow.appendChild(priceNameHeader);
    headerRow.appendChild(actionNameHeader);
    tableHeaderSection.appendChild(headerRow);
    productTable.appendChild(tableHeaderSection);
    productTable.appendChild(productTableBody);

    this.shadow.appendChild(addProductButton);
    this.shadow.appendChild(productTable);
    this.shadow.appendChild(productTableStyle);

    data.forEach((product) => {
      const productRow = document.createElement("tr");
      const productNameCell = document.createElement("td");
      const productPriceCell = document.createElement("td");
      const productActionCell = document.createElement("td");
      const editButton = document.createElement("button");
      const deleteButton = document.createElement("button");

      editButton.classList.add("edit-button");
      deleteButton.classList.add("delete-button");

      productNameCell.textContent = product.name;
      productPriceCell.textContent = "kr " + product.price + ",-";
      editButton.textContent = "Edit";
      deleteButton.textContent = "Delete";

      productTableBody.appendChild(productRow);
      productRow.appendChild(productNameCell);
      productRow.appendChild(productPriceCell);
      productRow.appendChild(productActionCell);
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
    });
    addProductButton.addEventListener("click", (evt) => {
      const addProdEvent = new CustomEvent("showaddproduct", {
        composed: true,
        bubbles: true,
      });
      this.shadow.dispatchEvent(addProdEvent);
    });
  }
}

//----------------------------- ProductForm-----------------------------
export class ProductForm extends HTMLElement {
  constructor() {
    super();

    this.formMode = "add";

    this.shadow = this.attachShadow({ mode: "open" });
    const formStyle = document.createElement("style");
    const formHeading = document.createElement("h2");
    const line = document.createElement("hr");
    const productForm = document.createElement("form");

    formStyle.textContent = `
        :host {
            display: block;
            max-width: 800px;
            margin: 24px auto;
            padding: 32px;
            background-color: var(--ivory);
            color: var(--espresso);
            border-radius: 8px;
            box-sizing: border-box;
            font-size: 16px;
            h2 {
                font-size: 24px;
            }
            input:not([type="submit"]):not([type="file"]),
            textarea {
                width: 100%;
                padding: 10px 12px;
                font-size: 16px;
                box-sizing: border-box;
            }
            label {
                display: inline-block;
                margin-top: 12px;
                margin-bottom: 5px;
                font-weight: 600;
            }
            button[type="button"],
            input[type="submit"] {
                border-radius: 999px;
                padding: 10px 20px;
                font-size: 16px;
                cursor: pointer;
                margin-top: 12px;
            }
            button[type="button"] {
                background-color: var(--ivory);
                color: var(--espresso);
                border: 2px solid var(--truffle);
                margin-right: 8px;
            }
            input[type="submit"] {
                background-color: var(--powder);
                color: var(--espresso);
                border: 2px solid var(--powder);
                font-weight: 600;
            }
        }
    `;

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
    const cancelButton = document.createElement("button");
    const submitButton = document.createElement("input");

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

    cancelButton.type = "button";
    cancelButton.id = "cancelAddProduct";
    cancelButton.textContent = "Cancel";

    submitButton.type = "submit";
    submitButton.value = "Add product";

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

    productForm.appendChild(document.createElement("hr"));
    productForm.appendChild(cancelButton);
    productForm.appendChild(submitButton);

    this.shadow.appendChild(formStyle);
    this.shadow.appendChild(formHeading);
    this.shadow.appendChild(line);
    this.shadow.appendChild(productForm);

    const theForm = this.shadow.querySelector("#theForm");

    this.shadow
      .querySelector("#cancelAddProduct")
      .addEventListener("click", (evt) => {
        theForm.reset();
        this.dispatchEvent(new CustomEvent("canceladdproduct"));
      });

    theForm.addEventListener("submit", (evt) => {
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
    });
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
