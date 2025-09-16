import { useState } from "react";
import { mnemonicToSeed } from "bip39";
import { Wallet } from "ethers";
import { HDNodeWallet } from "ethers/wallet";

function EthWallet({ mnemonics }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [addresses, setAddresses] = useState([]);

  async function EthFunc() {
    try {
      // Convert mnemonic → seed
      const seed = await mnemonicToSeed(mnemonics);

      // Convert Buffer → Uint8Array for ethers
      const hdNode = HDNodeWallet.fromSeed(new Uint8Array(seed));

      // Derive using BIP44 path for Ethereum
      const derivationPath = `m/44'/60'/${currentIndex}'/0'`;
      const child = hdNode.derivePath(derivationPath);

      // Create a wallet from private key
      const wallet = new Wallet(child.privateKey);

      // Update state
      setCurrentIndex(currentIndex + 1);
      setAddresses([...addresses, wallet.address]);
    } catch (error) {
      console.error("Error generating wallet:", error);
    }
  }

  return (
    <div className="p-4 bg-black text-cyan-400  shadow-lg mx-auto w-[50%]">
      <button
        onClick={EthFunc}
        className="px-4 py-2 bg-gray-800 text-white font-bold rounded-lg hover:bg-white hover:text-black transition duration-300 ease-in-out transform hover:scale-105"
      >
        Add ETH Wallet
      </button>
      <div className="mt-4">
        {addresses.length > 0 ? (
          addresses.map((p) => (
            <div
              key={p}
              className="p-2 bg-gray-800 rounded-lg shadow-md mt-2 hover:bg-gray-700 transition duration-300"
            >
              Eth- {p}
            </div>
          ))
        ) : (
          <div className="text-gray-500">No wallets added yet.</div>
        )}
      </div>
    </div>
  );
}

export default EthWallet;
