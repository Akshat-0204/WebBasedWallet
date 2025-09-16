import EthWallet from "../components/EthWallet";
import Info from "../components/InfoSection";
import MnemonicPart from "../components/mnemonics";

import SolanaWallet from "../components/SolanaWallet";

function WalletPage() {
  return (
    <div>
      <div className="bg-black h-screen w-screen flex flex-col gap-5 ">
        <Info/>
        <MnemonicPart />
        <SolanaWallet />
        <EthWallet />
      </div>
    </div>
  );
}

export default WalletPage;
