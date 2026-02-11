class AdminApp {
  constructor() {
    this.userEndpoint = 'http://localhost:3001/admin_api/users';
    this.sendMessageEndpoint = 'http://localhost:3001/admin_api/messages';

    // ✅ add these
    this.adminPingEndpoint = 'http://localhost:3001/customer_api/ping';
    this.adminReadEndpoint = 'http://localhost:3001/customer_api/read';
    this.adminInboxEmail = 'admin@minicom.local';

    this.selectedUserId = null;
    this.selectedUserEmail = null;

    $(document).ready(() => {
      this.loadUsers();
      this.startPollingInbox(); // ✅ add this

      document.getElementById('message-submit').onclick = (event) =>
        event.preventDefault() || this.sendMessage();
    });
  }

  startPollingInbox() {
    this.pollInterval = setInterval(() => this.pollInboxOnce(), 2000);
    this.pollInboxOnce();
  }

  pollInboxOnce() {
    return $.post(this.adminPingEndpoint, { email: this.adminInboxEmail })
      .done((unreadMessages) => {
        unreadMessages.forEach((m) => {
          alert(m.content);
          this.markAdminMessageRead(m.id);
        });
      })
      .fail((err) => {
        console.error('Admin inbox poll failed', err);
      });
  }

  markAdminMessageRead(messageId) {
    return $.post(this.adminReadEndpoint, {
      email: this.adminInboxEmail,
      message_id: messageId,
    });
  }

  setReceiver(context) {
    let dataAttributes = context.dataset;
    this.selectedUserEmail = dataAttributes.userEmail;
    this.selectedUserId = dataAttributes.userId;
    document.getElementById('message-receiver').value = dataAttributes.userEmail;
  }

  loadUsers() {
    $.get(this.userEndpoint).done((users) => {
      users.forEach((user) => this.addUserToList(user));
    });
  }

  addUserToList(user) {
    let userList = document.getElementById('user-list');
    let listItem = document.createElement('li');
    let userEmail = document.createTextNode(user.email);

    listItem.setAttribute('data-user-id', user.id);
    listItem.setAttribute('data-user-email', user.email);
    listItem.classList.add('list-group-item');
    listItem.onclick = () => this.setReceiver(listItem);

    listItem.appendChild(userEmail);
    userList.appendChild(listItem);
  }

  sendMessage() {
    let message = {
      content: document.getElementById('message-content').value,
      user_id: this.selectedUserId,
      email: this.selectedUserEmail,
    };

    return $.post(this.sendMessageEndpoint, message);
  }
}
