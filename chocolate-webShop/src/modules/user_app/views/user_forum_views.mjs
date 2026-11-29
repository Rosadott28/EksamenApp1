export class UserForumView extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });

    const styleLink = document.createElement("link");
    styleLink.rel = "stylesheet";
    styleLink.href = "./user.css";
    this.shadow.appendChild(styleLink);

    const heading = document.createElement("h2");
    heading.textContent = "Sukkergris Forum";
    this.shadow.appendChild(heading);

    const newPostButton = document.createElement("button");
    newPostButton.textContent = "New Post";
    newPostButton.type = "button";
    this.shadow.appendChild(newPostButton);

    this.newPostButton = newPostButton;

    const messageContainer = document.createElement("div");
    this.messageContainer = messageContainer;

    const theForm = document.createElement("form");
    const headingLabel = document.createElement("label");
    const headingInput = document.createElement("input");
    const messageLabel = document.createElement("label");
    const messageInput = document.createElement("textarea");
    const publishButton = document.createElement("button");

    theForm.hidden = true;
    headingInput.name = "heading";
    messageInput.name = "message_text";
    headingInput.required = true;
    messageInput.required = true;
    publishButton.type = "submit";

    headingLabel.htmlFor = "heading";
    messageLabel.htmlFor = "message";
    headingInput.id = "heading";
    messageInput.id = "message";

    headingLabel.textContent = "Heading";
    messageLabel.textContent = "Message";
    publishButton.textContent = "Publish";

    theForm.appendChild(headingLabel);
    theForm.appendChild(headingInput);
    theForm.appendChild(messageLabel);
    theForm.appendChild(messageInput);
    theForm.appendChild(publishButton);
    this.shadow.appendChild(theForm);
    this.shadow.appendChild(messageContainer);

    newPostButton.addEventListener("click", (evt) => {
      if (theForm.hidden) {
        theForm.hidden = false;
        newPostButton.textContent = "Cancel";
      } else {
        theForm.hidden = true;
        newPostButton.textContent = "New Post";
      }
    });

    theForm.addEventListener("submit", (evt) => {
      evt.preventDefault();

      const formData = new FormData(theForm);

      const publishMessage = new CustomEvent("publishmessage");
      publishMessage.messageForm = formData;
      this.dispatchEvent(publishMessage);
    });
  }
  //-----------------------------------------
  refresh(messages, myMessages, users) {
    this.messageContainer.replaceChildren(); //tømmer forumvisningen før den oppdateres, slik at innlegg ikke vises flere ganger.
    this.threadCards = new Map(); 
    //oppretter en tom samling der lagres hvert hovedinnlegg med tråd-ID, bruk eks get(15)

    if (messages.length === 0) {
      const noMessages = document.createElement("p");
      noMessages.textContent = "No messages yet. Be the first to post!";
      this.messageContainer.appendChild(noMessages);
      return;
    }

    const orderedMessages = messages.slice().reverse(); // Lager en kopi av meldingslisten og snur rekkefølgen.

    // Går gjennom meldingene og lager ett hovedinnlegg per tråd
    orderedMessages.forEach((message) => {
      if (!this.threadCards.has(message.thread)) {
        this.renderMessage(message, myMessages, users);
      }
    });

  // Går gjennom meldingene igjen og plasserer svar under riktig hovedinnlegg
    orderedMessages.forEach((reply) => {
      const thread = this.threadCards.get(reply.thread);

      if (reply.id !== thread.rootId) {
        this.renderReply(reply, users, myMessages, thread.messageCard);
      }
    });
  }

  //-----------------------------------------
  renderMessage(message, myMessages, users) {
    const messageCard = document.createElement("div");
    const deleteButton = document.createElement("button");

    deleteButton.classList.add("delete-button");
    messageCard.classList.add("message-card");

    deleteButton.textContent = "Delete";

    const author = users.find((user) => user.id === message.user_id);
    const isOwnMessage = myMessages.some(
      (myMessage) => myMessage.id === message.id,
    );

    messageCard.appendChild(this.createAuthorRow(author));
    this.appendMessageContent(messageCard, message);

    if (!isOwnMessage) {
      messageCard.appendChild(this.createUserRating(author));
    }

    messageCard.appendChild(this.createReplyForm(message));

    if (isOwnMessage) {
      messageCard.appendChild(deleteButton);
      this.setUpDeleteButton(deleteButton, message);  // Kaller en egen metode som legger til klikkhendelsen for sletting.
    }

    this.messageContainer.prepend(messageCard); //prepend passer på at visningen er i rekkefølge
    this.threadCards.set(message.thread, {
      rootId: message.id,
      messageCard: messageCard,
    });
  }

  //-----------------------------------------
  createReplyForm(message) {
    const replyForm = document.createElement("form");
    const replyInput = document.createElement("input");

    replyInput.type = "text";
    replyInput.placeholder = "Reply...";
    replyInput.required = true;

    replyForm.appendChild(replyInput);
    this.setupReplyForm(replyForm, replyInput, message);

    return replyForm;
  }

  //-----------------------------------------
  setupReplyForm(replyForm, replyInput, message) {
    replyForm.addEventListener("submit", (evt) => {
      evt.preventDefault();

      const replyMessage = new CustomEvent("replymessage", {
        detail: {
          heading: message.heading,
          message_text: replyInput.value.trim(),
          thread: message.thread,
        },
      });

      if (replyInput.value.trim() === "") {
        //slik at man ikke kan sende tom mld
        return;
      }

      this.dispatchEvent(replyMessage);
    });
  }

  //-----------------------------------------
  setUpDeleteButton(deleteButton, message) {
    deleteButton.addEventListener("click", (evt) => {
      const deleteMessage = new CustomEvent("deletemessage", {
        detail: message,
      });

      this.dispatchEvent(deleteMessage);
    });
  }

  //-----------------------------------------
  createAuthorRow(author) {
    const authorRow = document.createElement("div");
    const messageAuthor = document.createElement("small");
    const messageRating = document.createElement("small");
    authorRow.classList.add("author-row");

    messageAuthor.textContent = author.username;
    messageRating.textContent = author.beenz + "/5";
    if (author.beenz === null) {
      messageRating.textContent = "Not rated yet";
    }

    authorRow.appendChild(messageAuthor);
    authorRow.appendChild(messageRating);
    return authorRow;
  }

  //-----------------------------------------
  appendMessageContent(messageCard, message) {
    const messageHeading = document.createElement("h3");
    const line = document.createElement("hr");
    const messageText = document.createElement("p");

    messageHeading.textContent = message.heading;
    messageText.textContent = message.message;

    messageCard.appendChild(messageHeading);
    messageCard.appendChild(line);
    messageCard.appendChild(messageText);
  }

  //-----------------------------------------
  renderReply(reply, users, myMessages, messageCard) {
    const replyText = document.createElement("p");
    replyText.classList.add("reply-text");
    const replyAuthor = users.find((user) => user.id === reply.user_id);
    replyText.textContent = replyAuthor.username + " replied: " + reply.message;

    const isOwnReply = myMessages.some(
      (myMessage) => myMessage.id === reply.id,
    );
    if (isOwnReply) {
      const replyDeleteButton = document.createElement("button");

      replyDeleteButton.classList.add("reply-delete-button");
      replyDeleteButton.textContent = "Delete";

      replyText.appendChild(replyDeleteButton);

      replyDeleteButton.addEventListener("click", () => {
        const deleteReply = new CustomEvent("deletemessage", {
          detail: reply,
        });
        this.dispatchEvent(deleteReply);
      });
    }
    messageCard.insertBefore(replyText, messageCard.querySelector("form"));
  }

  //-----------------------------------------
  createUserRating(author) {
    const ratingContainer = document.createElement("div");

    const ratings = [1, 2, 3, 4, 5];

    ratings.forEach((rating) => {
      const starButton = document.createElement("button");
      starButton.classList.add("star-button");
      starButton.type = "button";
      starButton.value = rating;
      starButton.textContent = "☆"; //lager 5 klikkbare knapper
      ratingContainer.appendChild(starButton);
    });

    ratingContainer.addEventListener("click", (evt) => {
      if (!evt.target.classList.contains("star-button")) {
        return;
      }

      const selectedRating = Number(evt.target.value);

      const rateUser = new CustomEvent("rateuser", {
        detail: {
          userid: author.id,
          beenz: selectedRating,
        },
      });
      this.dispatchEvent(rateUser);

      ratingContainer.querySelectorAll(".star-button").forEach((button) => {
        if (Number(button.value) <= selectedRating) {
          button.textContent = "★";
        } else {
          button.textContent = "☆";
        }
      });
    });

    return ratingContainer;
  }

  //-----------------------------------------
  resetForm() {
    this.shadow.querySelector("form").reset();
    this.shadow.querySelector("form").hidden = true;
    this.newPostButton.textContent = "New Post";
  }
}
customElements.define("user-forum-view", UserForumView);
