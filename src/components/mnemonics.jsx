import { generateMnemonic } from "bip39";
import { useState } from "react";

function MnemonicPart() {
  const [mnemonic, setMnemonic] = useState("");

  return (
    <div className="flex justify-between items-center p-4 bg-black text-cyan-400 shadow-lg mx-auto w-[50%]">
      <button
        onClick={async function () {
          const mn = await generateMnemonic();
          setMnemonic(mn);
        }}
        className="px-4 py-2 bg-gray-800 text-white font-bold rounded-lg hover:bg-white hover:text-black transition duration-300 ease-in-out transform hover:scale-105"
      >
        Create Seed Phrase
      </button>

      <input
        type="text"
        value={mnemonic}
        readOnly
        className="ml-4 p-2 bg-gray-800 text-cyan-400 rounded-lg shadow-inner w-full"
      />
    </div>
  );
}

export default MnemonicPart;