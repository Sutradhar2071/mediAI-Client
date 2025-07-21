// components/SearchInput.jsx
import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchInput = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder}
        className="input input-bordered w-full max-w-xs pl-10"
        value={value}
        onChange={onChange}
      />
      <FaSearch className="absolute left-3 top-3 text-gray-400" />
    </div>
  );
};

export default SearchInput;