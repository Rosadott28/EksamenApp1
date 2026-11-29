export class OrderView extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }

  //-----------------------------------------
  createTableHeader() {
    const tableHeaderSection = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const orderIdHeader = document.createElement("th");
    const customerNameHeader = document.createElement("th");
    const orderDateHeader = document.createElement("th");
    const actionHeader = document.createElement("th");

    orderIdHeader.textContent = "order id";
    customerNameHeader.textContent = "customer name";
    orderDateHeader.textContent = "order date";
    actionHeader.textContent = "action";

    headerRow.appendChild(orderIdHeader);
    headerRow.appendChild(customerNameHeader);
    headerRow.appendChild(orderDateHeader);
    headerRow.appendChild(actionHeader);
    tableHeaderSection.appendChild(headerRow);

    return tableHeaderSection;
  }

  //-----------------------------------------
  createActionCell(order) {
    const orderActionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "Delete";

    orderActionCell.appendChild(deleteButton);

    deleteButton.addEventListener("click", (evt) => {
      const deleteOrder = new CustomEvent("deleteorder", {
        detail: order,
      });
      this.dispatchEvent(deleteOrder);
    });
    return orderActionCell;
  }

  //-----------------------------------------
  createOrderRow(order) {
    const orderRow = document.createElement("tr");
    const orderIdCell = document.createElement("td");
    const orderCustomerCell = document.createElement("td");
    const orderDateCell = document.createElement("td");

    orderIdCell.textContent = order.id;
    orderCustomerCell.textContent = order.customer_name;
    orderDateCell.textContent = new Date(order.date).toLocaleDateString(
      "en-GB",
    ); // Viser datoen i et lesbart format, uten klokkeslett siden API-et ikke oppgir tid.

    orderRow.appendChild(orderIdCell);
    orderRow.appendChild(orderCustomerCell);
    orderRow.appendChild(orderDateCell);
    orderRow.appendChild(this.createActionCell(order));

    return orderRow;
  }

  //-----------------------------------------
  refresh(orders) {
    if (!orders) {
      return;
    } // Hvis det oppstår en feil i api_service, returneres funksjonen.

    this.shadow.replaceChildren();

    const styleLink = document.createElement("link");
    styleLink.rel = "stylesheet";
    styleLink.href = "./admin.css";
    this.shadow.appendChild(styleLink);

    if (orders.length === 0) {
      const noOrders = document.createElement("p");
      noOrders.textContent = "No orders yet.";
      this.shadow.appendChild(noOrders);
      return;
    }

    const orderTable = document.createElement("table");
    const orderTableBody = document.createElement("tbody");

    orderTable.appendChild(this.createTableHeader());
    orderTable.appendChild(orderTableBody);

    this.shadow.appendChild(orderTable);

    //-----------------------------------------
    orders.forEach((order) => {
      orderTableBody.appendChild(this.createOrderRow(order));
    });
  }
}
customElements.define("order-view", OrderView);
