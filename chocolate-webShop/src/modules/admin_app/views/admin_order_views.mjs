export class OrderView extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }
  //-----------------------------------------
  refresh(orders) {
    if (!orders) {
      return;
    } //if an error is catched in api_service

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
    orderTable.appendChild(tableHeaderSection);
    orderTable.appendChild(orderTableBody);

    this.shadow.appendChild(orderTable);

    //-----------------------------------------
    orders.forEach((order) => {
      const orderRow = document.createElement("tr");
      const orderIdCell = document.createElement("td");
      const orderCustomerCell = document.createElement("td");
      const orderDateCell = document.createElement("td");
      const orderActionCell = document.createElement("td");
      const deleteButton = document.createElement("button");

      deleteButton.classList.add("delete-button");

      orderIdCell.textContent = order.id;
      orderCustomerCell.textContent = order.customer_name;
      orderDateCell.textContent = new Date(order.date).toLocaleDateString(
        "nb-NO",
      ); //lesbar tid, kun dato fordi api ikke tar med tid

      deleteButton.textContent = "Delete";

      orderRow.appendChild(orderIdCell);
      orderRow.appendChild(orderCustomerCell);
      orderRow.appendChild(orderDateCell);
      orderRow.appendChild(orderActionCell);
      orderTableBody.appendChild(orderRow);
      orderActionCell.appendChild(deleteButton);

      deleteButton.addEventListener("click", (evt) => {
        const deleteOrder = new CustomEvent("deleteorder", {
          detail: order,
        });
        this.dispatchEvent(deleteOrder);
      });
    });
  }
}
customElements.define("order-view", OrderView);
