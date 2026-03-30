import { useState } from "react";
import { ethers } from "ethers";

interface ApiItem {
  _id: string;
  network: string;
  owner: string;
  amount: string;
  txHash: string;
  blockNumber: number;
  logIndex: number;
  isProcessed: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Props {
  data: ApiItem[];
}

const USDT_CONTRACT = "0x55d398326f99059fF775485246999027B3197955";

const ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
];

const provider = new ethers.JsonRpcProvider(
  "https://bsc-dataseed.binance.org/"
);

export default function DataTable({ data }: Props) {
  const [balances, setBalances] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({});

  const handleCheckBalance = async (address: string) => {
    try {
      setLoading((prev) => ({ ...prev, [address]: true }));

      const contract = new ethers.Contract(USDT_CONTRACT, ABI, provider);
      const balance = await contract.balanceOf(address);
      const decimals = await contract.decimals();
      const formatted = ethers.formatUnits(balance, decimals);

      setBalances((prev) => ({
        ...prev,
        [address]: formatted,
      }));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading((prev) => ({ ...prev, [address]: false }));
    }
  };

  const handleTransferFund = (id: string) => {
    alert(`Transferring fund for ${id}`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="px-4 py-3 text-sm">No</th>
            <th className="px-4 py-3 text-sm">Check Balance</th>
            <th className="px-4 py-3 text-sm">Transfer</th>
            <th className="px-4 py-3 text-sm">Balance</th>
            <th className="px-4 py-3 text-sm">User Address</th>
            <th className="px-4 py-3 text-sm">Amount</th>
            <th className="px-4 py-3 text-sm">Network</th>
            <th className="px-4 py-3 text-sm">Block</th>
            <th className="px-4 py-3 text-sm">Created</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item._id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3">{index + 1}</td>

              <td className="px-4 py-3">
                <button
                  onClick={() => handleCheckBalance(item.owner)}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  {loading[item.owner] ? "Checking..." : "Check"}
                </button>
              </td>

              <td className="px-4 py-3">
                <button
                  onClick={() => handleTransferFund(item._id)}
                  className="bg-blue-600 text-white px-2 py-1 rounded"
                >
                  Transfer
                </button>
              </td>

              <td className="px-4 py-3 text-xs font-mono">
                {balances[item.owner] || "0.00"}
              </td>

              <td className="px-4 py-3 text-xs font-mono">
                {item.owner}
              </td>

              <td className="px-4 py-3">Unlimited</td>
              <td className="px-4 py-3">{item.network}</td>
              <td className="px-4 py-3">{item.blockNumber}</td>
              <td className="px-4 py-3">
                {new Date(item.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}