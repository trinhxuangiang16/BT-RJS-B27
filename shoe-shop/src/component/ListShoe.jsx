import React from "react";

export default function ListShoe({ shoe, handleShowShoe }) {
  return (
    <div className="row" style={{ width: "70%", margin: "50px auto" }}>
      {shoe.map((item) => (
        <div key={item.id} className="col-md-3 mb-4">
          <div className="card h-100">
            <img src={item.image} className="card-img-top" alt={item.name} />
            <div className="card-body text-start">
              <h5 className="card-title" style={{ height: 50 }}>
                {item.name}
              </h5>
              <p className="card-text">{item.price}$</p>
              <button
                className="btn"
                style={{ backgroundColor: "black", color: "white" }}
                onClick={() => {
                  handleShowShoe(item.id);
                }}
                data-bs-toggle="modal"
                data-bs-target="#detailModal"
              >
                See more detail
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
