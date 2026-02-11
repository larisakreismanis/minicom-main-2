class Minicom {
  constructor() {
    this.messengerApi = 'http://localhost:3001/customer_api/ping';
    this.sendCustomerMessageEndpoint = 'http://localhost:3001/customer_api/messages';

    $(document).ready(() => {
      this.logIn();

      document.getElementById('sign-in').onclick = (event) => {
        event.preventDefault();
        this.register();
      };

      document.getElementById('customer-message-submit').onclick = (event) =>
        event.preventDefault() || this.sendCustomerMessage();
    });
  }

  register() {
    let email = document.getElementById('user-email').value;
    document.cookie = `user=${email}; SameSite=Lax`;
    this.logIn();
  }

  async logIn() {
    let email = Cookies.get('user');
    if (!email) return;

    this.addNameToDom(email);
    this.updateSignInForm();

    let unreadMessages = await $.post(this.messengerApi, { email }).then();

    unreadMessages.forEach((message) => {
      alert(message.content);
      this.markRead(email, message.id);
    });
  }

  updateSignInForm() {
    document.getElementById('sign-in').innerText = 'Switch User!';
  }

  markRead(email, message_id) {
    $.post('http://localhost:3001/customer_api/read', {
      email,
      message_id,
    });
  }

  addNameToDom(email) {
    let name = email.split('@')[0];
    document.getElementById('welcome').innerText = `Welcome, ${name}!`;
  }

  // sendCustomerMessage() {
  //   let message = {
  //     content: document.getElementById('message-content').value,
  //     user_id: this.selectedUserId,
  //     email: this.selectedUserEmail,
  //   };

  //   return $.post(this.sendCustomerMessageEndpoint, message);
  // }
  sendCustomerMessage() {
    const content = document.getElementById('message-content').value.trim();
    if (!content) return;

    const email = Cookies.get('user'); // who is sending
    return $.post(this.sendCustomerMessageEndpoint, { email, content })
      .then(() => {
        document.getElementById('message-content').value = '';
      })
      .catch((err) => {
        console.error('Send failed:', err);
        alert('Send failed, check console/network tab.');
      });
  }
}
