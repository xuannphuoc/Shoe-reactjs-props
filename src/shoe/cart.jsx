import { useState } from "react";

export default function Cart({
  listCarts,
  handleRemoveProductCartProps,
  handleUpdateQtyCartProps,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const renderListProduct = () => {
    return listCarts.map((item) => (
      <tr
        key={item.id}
        className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
      >
        <th
          scope="row"
          className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
        >
          {item.name}
        </th>
        <td className="px-6 py-4"> {item.price}</td>
        <td className="px-6 py-4">
          <button
            onClick={() => handleUpdateQtyCartProps(item.id, false)}
            className="px-2 py-1 mr-2 text-sm text-white bg-purple-700 rounded-lg"
          >
            -
          </button>
          {item.soLuong}
          <button
            onClick={() => handleUpdateQtyCartProps(item.id, true)}
            className="px-2 py-1 ml-2 text-sm text-white bg-purple-700 rounded-lg"
          >
            +
          </button>
        </td>
        <td className="px-6 py-4">$ {item.price * item.soLuong}</td>
        <td>
          <button
            type="button"
            onClick={() => handleRemoveProductCartProps(item.id)}
            className="px-5 py-2.5 text-sm font-medium text-white bg-red-700 rounded-lg"
          >
            Remove
          </button>
        </td>
      </tr>
    ));
  };

  const calcTotalQty = () =>
    listCarts.reduce((total, item) => total + item.soLuong, 0);

  return (
    <div>
      {/* Nút mở modal */}
      <button
        onClick={() => setIsOpen(true)}
        className="block text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5"
      >
        Open cart ({calcTotalQty()})
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative w-full max-w-5xl p-4 bg-white rounded-lg shadow">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-xl font-semibold text-gray-900">Cart</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 text-gray-400 rounded-lg hover:bg-gray-200"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-4 md:p-5 space-y-4">
              <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3">
                        Product name
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Price
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Quantity
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Total Price
                      </th>
                    </tr>
                  </thead>
                  <tbody>{renderListProduct()}</tbody>
                </table>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center p-4 border-t">
              <button
                onClick={() => setIsOpen(false)}
                className="px-5 py-2.5 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-lg hover:bg-gray-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
