import { useState } from "react";
import { useNavigate } from "react-router-dom";
function SearchBar() {
  const navigate = useNavigate();//page change 
  const [location, setLocation] = useState("");//location 
  const [type, setType] = useState("");//store the proprty type 
  const [maxPrice, setMaxPrice] = useState("");//store the price select by user 

  const handleSearch = (e) => {//function that runs when the search form is submitted.
    e.preventDefault();//e is event object 
    const params = new URLSearchParams();
    if (location) {//if check the location whether the user selected
      params.append("location", location);
    }
    if (type) {//Checks whether the user selected a property type
      params.append("type", type);
    }
    if (maxPrice) {//Adds the maximum price to the URL parameters
      params.append("maxPrice", maxPrice);
    }
    navigate(`/properties?${params.toString()}`);
  };
  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <div className="search-field">
        //location search
        <label>Location</label>
        <input
          type="text"
          placeholder="e.g. Pune"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      <div className="search-field">
        //property search
        <label>Property Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="PG">PG</option>
          <option value="Room">Room</option>
          <option value="Flat">Flat</option>
          <option value="Hostel">Hostel</option>
        </select>
      </div>
//price search
      <div className="search-field">
        <label>Maximum Budget</label>
        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        >
          <option value="">Any Budget</option>
          <option value="5000">₹5,000</option>
          <option value="10000">₹10,000</option>
          <option value="15000">₹15,000</option>
          <option value="20000">₹20,000</option>
        </select>
      </div>

      <button type="submit" className="search-btn">
        Search
      </button>
    </form>
  );
}

export default SearchBar;