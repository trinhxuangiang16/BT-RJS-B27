import React from "react";

export default function Modal({ chooseShoe }) {
  return (
    <div>
      <div
        className="modal fade"
        id="detailModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                {chooseShoe.name}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <h3>${chooseShoe.price}</h3>
              <p>{chooseShoe.description}</p>
              <p>Remaining {chooseShoe.quantity} products</p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button type="button" className="btn btn-primary">
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
