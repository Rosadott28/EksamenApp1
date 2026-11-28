export class LoginView extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });

    const styleLink = document.createElement("link");
    styleLink.rel = "stylesheet";
    styleLink.href = "./user.css";
    this.shadow.appendChild(styleLink);

    const loginform = document.createElement("form");
    const loginBox = document.createElement("div");
    const loginHeading = document.createElement("h2");
    const usernameLabel = document.createElement("label");
    const usernameInput = document.createElement("input");
    const passwordLabel = document.createElement("label");
    const passwordInput = document.createElement("input");
    const loginButton = document.createElement("button");
    const cancelButton = document.createElement("button");

    usernameLabel.textContent = "Username";
    passwordLabel.textContent = "Password";
    loginButton.textContent = "Login";
    cancelButton.textContent = "Cancel";
    loginHeading.textContent = "Login";

    loginform.id = "loginForm";
    loginBox.id = "loginBox";
    usernameInput.id = "username";
    usernameInput.name = "username";
    usernameInput.type = "email";
    usernameInput.required = true;
    passwordInput.id = "password";
    passwordInput.name = "password";
    passwordInput.type = "password";
    passwordInput.required = true;
    usernameLabel.htmlFor = "username";
    passwordLabel.htmlFor = "password";
    loginButton.type = "submit";
    cancelButton.type = "button";

    usernameInput.placeholder = "Enter Username";
    passwordInput.placeholder = "Enter Password";

    loginform.appendChild(loginBox);
    loginBox.appendChild(loginHeading);
    loginBox.appendChild(usernameLabel);
    loginBox.appendChild(usernameInput);
    loginBox.appendChild(passwordLabel);
    loginBox.appendChild(passwordInput);
    loginBox.appendChild(loginButton);
    loginBox.appendChild(cancelButton);

    this.shadow.appendChild(loginform);

    const loginForm = this.shadow.querySelector("#loginForm");

    loginForm.addEventListener("submit", (evt) => {
      evt.preventDefault();

      const username = usernameInput.value;
      const password = passwordInput.value;

      const loginUser = new CustomEvent("loginuser");
      loginUser.username = username;
      loginUser.password = password;

      this.dispatchEvent(loginUser);
      // sender username og password til api funksjonen
    });

    cancelButton.addEventListener("click", (evt) => {
      loginForm.reset();
      this.dispatchEvent(new CustomEvent("cancelLogin"));
    });
  }

  //-----------------------------------------
  resetForm() {
    this.shadow.querySelector("#loginForm").reset();
  }
}
customElements.define("login-view", LoginView);
