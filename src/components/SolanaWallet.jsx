import { useState } from "react"
import { mnemonicToSeed } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl"


function SolanaWallet({mnemonic}){

    const [currentIndex , setCurrentIndex] = useState(0);
    const [publicKeys , setPublickeys] = useState([]);

    function pubKeyFunc(){
        const seed = mnemonicToSeed(mnemonic);
        const path = `m/44'/501'/${currentIndex}'/0'`;
        const derivedSeed = derivePath(path, seed.toString("hex")).key;
        const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
        const keypair = Keypair.fromSecretKey(secret);

        setCurrentIndex(currentIndex + 1);
        setPublickeys([...publicKeys, keypair.publicKey]);
    }

    return (
    <div className="p-4 bg-black text-cyan-400  shadow-lg mx-auto w-[50%]">
      <button
        onClick={pubKeyFunc}
        className="px-4 py-2 bg-gray-800 text-white font-bold rounded-lg hover:bg-white hover:text-black transition duration-300 ease-in-out transform hover:scale-105"
      >
        Add SOL Wallet
      </button>
      <div className="mt-4">
        {publicKeys.map((p, index) => (
          <div
            key={index}
            className="p-2 bg-gray-800 rounded-lg shadow-md mt-2 hover:bg-gray-700 transition duration-300"
          >
          {p.toBase58()}
          </div>
        ))}
      </div>
    </div>
    )
}

export default SolanaWallet;

