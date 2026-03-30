import { Wallet, MapPin } from 'lucide-react';
import Card from './Card';
import { useEffect, useState } from 'react';

export default function DashboardHome() {
  const [data , setData] = useState([]);
 useEffect(() => {
    fetch("http://159.198.66.79:3000/api/approved")
      .then((res) => res.json())
      .then((result) => {
        console.log(result);
        setData(result);
      })

      .catch((error) => console.error(error));
  }, []);
  return (
    <div className="space-y-6">
      <h2 className="text-3xl">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          icon={<MapPin className="w-8 h-8 text-green-600" />}
          title="Total Address Count"
          value={data.count}
        />
        {/* <Card
          icon={<Wallet className="w-8 h-8 text-green-600" />}
          title="Total Available Balance"
          value="$125,847.50"
        /> */}
      </div>

      {/* <div className="mt-6">
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center gap-2">
          Update Balance All
          <span className="text-lg">&gt;&gt;</span>
        </button>
      </div> */}
    </div>
  );
}
