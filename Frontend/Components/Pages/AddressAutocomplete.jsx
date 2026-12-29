import { useState } from "react";
import axios from "axios";

const AddressAutocomplete = ({ value, onSelect, placeholder, className }) => {
  const [suggestions, setSuggestions] = useState([]);

  const searchAddress = async (text) => {
    onSelect(text);

    if (text.length < 3) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            q: text,
            format: "json",
            addressdetails: 1,
            limit: 5,
          },
          headers:{
            "Accept-Language" : "en",
          }
        }
      );

      setSuggestions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="relative">

      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => searchAddress(e.target.value)}
        className={className}
      />

      {suggestions.length > 0 && (
        <div className="absolute w-full bg-white border rounded-lg shadow-lg mt-1 z-50 max-h-60 overflow-y-auto">

          {suggestions.map((place) => (

            <div
              key={place.place_id}
              onClick={() => {
                onSelect(place.display_name);
                setSuggestions([]);
              }}
              className="px-4 py-3 hover:bg-gray-100 cursor-pointer"
            >
              📍 {place.display_name}
            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default AddressAutocomplete;