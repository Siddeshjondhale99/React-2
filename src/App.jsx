import { useCallback, useEffect, useState } from "react";

import "./App.css";

function App() {
  const [length, setlength] = useState(8);
  const [number, setnumber] = useState(false);
  const [char, setchar] = useState(false);
  const [password, setpassword] = useState("");

  const passwordg = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (number) {
      str += "0123456789";
    }
    if (char) {
      str += "!@#$%^&*-_+=[]{}~`";
    }

    for (let i = 1; i < length; i++) {
      let ch = Math.floor(Math.random() * str.length + 1);
      pass += str.toString(ch);
    }
    setpassword(pass);
  }, [length, number, char]);

  useEffect(() => {
    passwordg();
  }, [length, number, char]);

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
        <h2> Password Genrator </h2>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="Password"
            readOnly
          />
          <button className="outline-none bg-blue-700 hover:bg-blue-800 text-white px-3 py-0.5 shrink-0 transition-colors duration-200">
            Copy
          </button>
        </div>
        <div>
          <input
            type="range"
            defaultChecked={numberAllowed}
            className="flex items-center gap-x-1"
          />

          <input type="checkbox" />

          <input type="checkbox" />
        </div>
      </div>
    </>
  );
}

export default App;
