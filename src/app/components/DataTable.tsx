interface DataItem {
  id: number;
  balance: string;
  userAddress: string;
  totalAccess: number;
  transferAmount: string;
  addDate: string;
  lastBalanceCheck: string;
  lastAccessCheck: string;
  blockchain: string;
}

interface DataTableProps {
  data: DataItem[];
}

export default function DataTable({ data }: DataTableProps) {
  const handleCheckBalance = (id: number) => {
    alert(`Checking balance for entry ${id}`);
  };

  const handleCheckAccess = (id: number) => {
    alert(`Checking access for entry ${id}`);
  };

  const handleTransferFund = (id: number) => {
    alert(`Transferring fund for entry ${id}`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b border-gray-200">
            <th className="px-4 py-3 text-left text-sm">No</th>
            <th className="px-4 py-3 text-left text-sm">Check Balance</th>
            <th className="px-4 py-3 text-left text-sm">Check Access</th>
            <th className="px-4 py-3 text-left text-sm">Transfer Fund</th>
            <th className="px-4 py-3 text-left text-sm">Balance</th>
            <th className="px-4 py-3 text-left text-sm">User Address</th>
            <th className="px-4 py-3 text-left text-sm">Total Access</th>
            <th className="px-4 py-3 text-left text-sm">Transfer Amount</th>
            <th className="px-4 py-3 text-left text-sm">Add Date</th>
            <th className="px-4 py-3 text-left text-sm">Last Balance Check</th>
            <th className="px-4 py-3 text-left text-sm">Last Access Check</th>
            <th className="px-4 py-3 text-left text-sm">Blockchain</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-4 py-3 text-sm">{item.id}</td>
              <td className="px-4 py-3">
                <button
                  onClick={() => handleCheckBalance(item.id)}
                  className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                >
                  Check
                </button>
              </td>
              <td className="px-4 py-3">
                <button
                  onClick={() => handleCheckAccess(item.id)}
                  className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                >
                  Check
                </button>
              </td>
              <td className="px-4 py-3">
                <button
                  onClick={() => handleTransferFund(item.id)}
                  className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                >
                  Transfer
                </button>
              </td>
              <td className="px-4 py-3 text-sm">{item.balance}</td>
              <td className="px-4 py-3 text-sm font-mono text-xs">{item.userAddress}</td>
              <td className="px-4 py-3 text-sm">{item.totalAccess}</td>
              <td className="px-4 py-3 text-sm">{item.transferAmount}</td>
              <td className="px-4 py-3 text-sm">{item.addDate}</td>
              <td className="px-4 py-3 text-sm">{item.lastBalanceCheck}</td>
              <td className="px-4 py-3 text-sm">{item.lastAccessCheck}</td>
              <td className="px-4 py-3 text-sm">
                <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                  {item.blockchain}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
