import "./UserPanel.css";

function UserPanel({ logout }) {
  return (
    <div className="container userpanel">
      <h3>TradeFlow User</h3>
      <p className="email">hello@tradeflow.com</p>
      <hr />
      <p>
        <i class="fa fa-user-o" aria-hidden="true"></i>My Profile{" "}
        <span>/ Settings</span>
      </p>
      <hr />
      <p>
        <i class="fa fa-dot-circle-o" aria-hidden="true"></i>Console
      </p>
      <p>
        <i class="fa fa-dot-circle-o" aria-hidden="true"></i>Coin
      </p>
      <p>
        <i class="fa fa-ticket" aria-hidden="true"></i>Support
      </p>
      <p>
        <i class="fa fa-user-plus" aria-hidden="true"></i>Invite Friends
      </p>
      <hr />
      <p>
        <i class="fa fa-compass" aria-hidden="true"></i>Tour Kite
      </p>
      <p>
        <i class="fa fa-keyboard-o" aria-hidden="true"></i>Keyboard Shortcuts
      </p>
      <p>
        <i class="fa fa-question-circle" aria-hidden="true"></i>Help
      </p>
      <p onClick={logout}>
        <a href="#">
          <i class="fa fa-sign-out" aria-hidden="true"></i>Logout
        </a>
      </p>
    </div>
  );
}

export default UserPanel;
