import React, { useState } from "react";

const SearchWithDropdown = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  // data for test
  const items = [
    "Apple",
    "Banana",
    "Orange",
    "Mango",
    "Strawberry",
    "Grapes",
    "Pineapple",
    "Watermelon",
    "Papaya",
    "Peach",
    "Cherry",
    "Blueberry",
    "Raspberry",
    "Blackberry",
    "Kiwi",
    "Lemon",
    "Lime",
    "Coconut",
    "Avocado",
    "Fig",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setHighlightIndex(-1);
    if (value.trim() === "") {
      setResults([]);
    } else {
      const filtered = items.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev < results.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev > 0 ? prev - 1 : results.length - 1
      );
    } else if (e.key === "Enter") {
      if (highlightIndex >= 0 && highlightIndex < results.length) {
        setQuery(results[highlightIndex]);
        setResults([]);
      }
    }
  };

  return (
    <>
    <div className="relative w-96 mx-auto mt-10">
      {/* مربع البحث */}
      <div className="flex items-center border border-gray-600 rounded-full px-3 py-2 bg-[#1E1E1E] focus-within:border-blue-500">
        <span className="text-gray-400 mr-2">🔍</span>
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Search..."
          className="group flex-1 bg-transparent outline-none text-white placeholder-gray-500"
        />
      </div>

      {/* القائمة المنسدلة */}
      {results.length > 0 && (
        <ul className="absolute mt-[.1rem] w-full max-h-48 overflow-y-auto no-scrollbar bg-[#1E1E1E] border border-gray-600 rounded-lg shadow-lg">
          {results.map((result, idx) => (
            <li
              key={idx}
              className={`px-4 py-2 cursor-pointer ${
                idx === highlightIndex
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-700 text-white"
              }`}
              onClick={() => {
                setQuery(result);
                setResults([]);
              }}
            >
              {result}
            </li>
          ))}
        </ul>
      )}
    </div>
    {/* <div className="w-[24rem] mx-auto mt-10">
      <div className="relative h-[2.6rem] border border-gray-600 rounded-l-full px-3 py-2 bg-[#1E1E1E] focus-within:border-blue-500 focus-within:rounded-none">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="flex-1 bg-transparent outline-none text-white placeholder-gray-500 absolute left-[.5rem] top-[50%] translate-y-[-50%] h-full w-[80%]"
          />

          {query && (
            <>
            <div className="flex items-center justify-center absolute -left-[2rem] top-[50%] translate-y-[-50%] bg-amber-500 w-[2rem] h-full rounded-l-full">
              <Search className="size-[1.5rem] text-gray-400" />
            </div>
            <button
              onClick={handleClear}
              className="text-gray-400 hover:text-white mr-2  hover:bg-gray-700/20 rounded-full p-1 transition cursor-pointer absolute -right-[.5rem] top-[50%] translate-y-[-50%]"
            >
              <X className="size-[1.6rem]" />
            </button>
            </>
          )}
            <button
          onClick={handleSearch}
          className="flex items-center justify-center absolute -right-[2rem] top-[50%] translate-y-[-50%] bg-amber-500 w-[2rem] h-full rounded-r-full"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>
    </div> */}

    {/* <div className="w-[24rem] mx-auto mt-10">
      <div
        className={`relative flex items-center h-[2.6rem] border rounded-full bg-[#1E1E1E] px-2 transition 
        ${focused ? "border-blue-500" : "border-gray-600"}`}
      >
        {(focused || query) && (
          <button
            onClick={handleSearch}
            className="flex items-center justify-center w-[2rem] h-[2rem] rounded-full hover:bg-gray-700/30 transition"
          >
            <Search className="w-5 h-5 text-gray-300" />
          </button>
        )}


        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search..."
          className="flex-1 bg-transparent outline-none text-white placeholder-gray-500 px-2"
        />
        {query && (
          <button
            onClick={handleClear}
            className="flex items-center justify-center w-[2rem] h-[2rem] rounded-full hover:bg-gray-700/30 transition"
          >
            <X className="w-5 h-5 text-gray-300" />
          </button>
        )}
      </div>
    </div> */}
    </>
  );
};

export default SearchWithDropdown;
