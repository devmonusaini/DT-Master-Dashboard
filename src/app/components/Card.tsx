interface CardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
}

export default function Card({ icon, title, value }: CardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-green-50 rounded-lg">{icon}</div>
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-3xl mt-1">{value}</p>
        </div>
      </div>
    </div>
  );
}
