import "./item-manager-app.css"

import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {

  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */
;
  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);
  const [nextId, setNextId] = useState(1);
  const categoryRef = useRef(null);
  const priceRef = useRef(null);
  
  const getCategoryIcon = (category) => {
    if (category === "Stationary") return stationaryLogo;
    if (category === "Kitchenware") return kitchenwareLogo;
    if (category === "Appliance") return applianceLogo;
    return "";
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const addItem = () => {
    const name = itemName.current.value.trim();
    const category = categoryRef.current.value;
    const price = parseFloat(priceRef.current.value);
    
    if (name === "") {
      setErrorMsg("Item name must not be empty");
      return;
    }
    
    if (items.some(item => item.name.toLowerCase() === name.toLowerCase())) {
      setErrorMsg("Item must not be duplicated");
      return;
    }
    
    if (category === "") {
      setErrorMsg("Please select a category");
      return;
    }
    
    if (price < 0 || isNaN(price)) {
      setErrorMsg("Price must not be less than 0");
      return;
    }
    
    const newItem = {
      id: nextId,
      name: name,
      category: category,
      price: price
    };
    
    setItems([...items, newItem]);
    setNextId(nextId + 1);
    setErrorMsg("");
    
    itemName.current.value = "";
    categoryRef.current.value = "";
    priceRef.current.value = "";
  };
  
  

  //TODO: Your code goes here

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td><img src={getCategoryIcon(item.category)} alt={item.category} className="category-icon" /></td>
                <td>{item.price}</td>
                <td>
                    <img
                      src={deleteLogo}
                      alt="delete"
                      onClick={() => deleteItem(item.id)}
                      style={{cursor: 'pointer'}}
                    />
                </td>
              </tr>
            ))}
            <tr>
              <td>auto</td> 
              <td><input ref={itemName} type="text" /></td>
              <td>
                <select ref={categoryRef} defaultValue="">
                  <option value="" disabled>Select category</option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td><input ref={priceRef} type="number" /></td>
              <td><button onClick={addItem}>Add Item</button></td>
            </tr>

          
          </tbody>
        </table>
      </div>
      <div id="error-message">
         {errorMsg}
      </div>
    </>
  );
}

export default ItemManager