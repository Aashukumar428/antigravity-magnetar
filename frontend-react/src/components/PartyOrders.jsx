import mockOrders from "../data/mockOrders";

function PartyOrders() {
  return (
    <div className="orders-tab">

      <div className="tab-section-title">
        Recent Orders
      </div>

      {mockOrders.map((order) => (
        <div
          key={order.order_no}
          className="order-card"
        >
          <div className="order-card-top">
            <strong>{order.order_no}</strong>

            <span
              className={`order-status ${order.status.toLowerCase()}`}
            >
              {order.status}
            </span>
          </div>

          <div className="order-card-bottom">
            <span>{order.date}</span>

            <strong>
              ₹{order.amount.toLocaleString()}
            </strong>
          </div>
        </div>
      ))}

    </div>
  );
}

export default PartyOrders;