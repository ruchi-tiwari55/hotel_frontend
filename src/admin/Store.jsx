import { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/store";

export default function StoreManagement() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", price: "" });
  const [editIndex, setEditIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ---------------- GET ITEMS ----------------
  const getItems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/`); // GET all items
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching items:", error);
      setItems([]);
    }
  };

  useEffect(() => {
    getItems();
  }, []);

  // ---------------- ADD ITEM ----------------
  const addItem = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      quantity: Number(form.quantity),
      price: Number(form.price),
    };
    try {
      const res = await axios.post(`${API_BASE}/add`, payload); // POST add
      setItems((prev) => [...prev, res.data]);
      setForm({ name: "", quantity: "", price: "" });
    } catch (error) {
      console.error("Error adding item:", error);
      alert("Failed to add item ❌");
    }
  };

  // ---------------- EDIT ITEM ----------------
  const openEditModal = (index) => {
    const item = items[index];
    setForm({ name: item.name, quantity: item.quantity, price: item.price });
    setEditIndex(index);
    setShowModal(true);
  };

  const updateItem = async () => {
    if (editIndex === null) return;
    const itemToEdit = items[editIndex];
    const payload = {
      name: form.name,
      quantity: Number(form.quantity),
      price: Number(form.price),
    };
    try {
      const res = await axios.put(`${API_BASE}/update/${itemToEdit._id}`, payload); // PUT update
      const updatedItems = [...items];
      updatedItems[editIndex] = res.data; // update with response
      setItems(updatedItems);
      setShowModal(false);
      setForm({ name: "", quantity: "", price: "" });
      setEditIndex(null);
    } catch (error) {
      console.error("Error updating item:", error);
      alert("Failed to update item ❌");
    }
  };

  // ---------------- DELETE ITEM ----------------
  const deleteItem = async (index) => {
    const itemToDelete = items[index];
    try {
      await axios.delete(`${API_BASE}/delete/${itemToDelete._id}`); // DELETE
      setItems(items.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Failed to delete item ❌");
    }
  };

  // ---------------- CANCEL ITEM ----------------
  const cancelItem = async (index) => {
    const itemToCancel = items[index];
    try {
      const res = await axios.put(`${API_BASE}/cancel/${itemToCancel._id}`); // PUT cancel
      const updatedItems = [...items];
      updatedItems[index] = res.data;
      setItems(updatedItems);
    } catch (error) {
      console.error("Error cancelling item:", error);
      alert("Failed to cancel item ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-4 text-teal-700">Store Management</h2>

      {/* ---------------- ADD ITEM FORM ---------------- */}
      <form
        onSubmit={addItem}
        className="bg-white p-6 rounded-xl shadow-lg grid grid-cols-3 gap-4 mb-6"
      >
        <input
          type="text"
          placeholder="Item Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          className="p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          required
          className="p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
          className="p-2 border rounded"
        />
        <button
          type="submit"
          className="col-span-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Add Item
        </button>
      </form>

      {/* ---------------- ITEMS TABLE ---------------- */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3">Item Name</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Price</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-500">
                  No items added yet
                </td>
              </tr>
            )}
            {items.map((item, index) => (
              <tr key={item._id || index} className="border-t">
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.quantity}</td>
                <td className="p-3">₹{item.price}</td>
                <td className="p-3 flex gap-2 justify-center">
                  <button
                    onClick={() => openEditModal(index)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteItem(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => cancelItem(index)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---------------- EDIT MODAL ---------------- */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg relative">
            <h3 className="text-xl font-bold mb-4">Edit Item</h3>
            <input
              type="text"
              placeholder="Item Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-2 mb-3 border rounded"
            />
            <input
              type="number"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="w-full p-2 mb-3 border rounded"
            />
            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full p-2 mb-3 border rounded"
            />
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={updateItem}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
