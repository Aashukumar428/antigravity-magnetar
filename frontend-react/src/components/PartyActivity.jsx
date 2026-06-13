import {
  ShoppingBag,
  Receipt,
  Wallet,
  User,
} from "lucide-react";

import mockActivity from "../data/mockActivity";

function getIcon(type) {
  switch (type) {
    case "order":
      return <ShoppingBag size={15} />;

    case "invoice":
      return <Receipt size={15} />;

    case "payment":
      return <Wallet size={15} />;

    default:
      return <User size={15} />;
  }
}

function PartyActivity() {
  return (
    <div className="activity-tab">

      <div className="tab-section-title">
        Recent Activity
      </div>

      {mockActivity.map((item, index) => (
        <div
          key={index}
          className="activity-timeline-item"
        >
          <div className="activity-icon">
            {getIcon(item.type)}
          </div>

          <div className="activity-content">
            <strong>{item.title}</strong>

            <p>{item.description}</p>

            <span>{item.date}</span>
          </div>
        </div>
      ))}

    </div>
  );
}

export default PartyActivity;