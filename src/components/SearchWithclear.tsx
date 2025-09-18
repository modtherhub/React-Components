import { useState, useEffect, useRef } from "react";
import { X, Search } from "lucide-react";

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

const SearchWithClear = () => {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const componentRef = useRef<HTMLDivElement>(null);

  
  const handleClear = () => {
    setQuery("");
  };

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

  const handleSearch = () => {
    console.log("Searching for:", query);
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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (componentRef.current && !componentRef.current.contains(event.target as Node)) {
        setResults([]); // hide the dropdown
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
    <div ref={componentRef} className="relative w-[24rem] mx-auto">
      <div className="flex  items-center">
        <div
          className={`relative flex items-center flex-1 h-[2.6rem] rounded-l-full pl-3 transition border ${
            focused ? "border-[#214981]" : "border-[#2f353d]"
          } bg-[#151b23]`}
        >
          {focused && (
            <div className="flex items-center justify-center mr-2">
              <Search className="size-[1.2rem] text-gray-400" />
            </div>
          )}
          <input
            type="text"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search..."
            className="flex-1 bg-transparent outline-none text-white placeholder-gray-500"
          />
          {/* X button to delete data user inter */}
          {query && (
            <button
              onClick={handleClear}
              className="text-gray-400 hover:text-white  hover:bg-gray-700/30 rounded-full p-1 transition"
            >
              <X className="size-[1.2rem]" />
            </button>
          )}
        </div>
        <button
          onClick={handleSearch}
          className="flex items-center justify-center bg-[#212830] hover:cursor-pointer transition size-[2.6rem] rounded-r-full border-t border-r border-b border-[#2f353d] text-neutral-500 hover:text-black"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      {results.length > 0 && (
        <ul className="absolute mt-[.1rem] w-full max-h-48 overflow-y-auto no-scrollbar bg-[#1E1E1E] border border-[#1e1e1e] rounded-lg shadow-lg">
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
    </>
  );
};

export default SearchWithClear;