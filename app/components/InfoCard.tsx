type Props = {
  title: string;
  children: React.ReactNode;
};

export default function InfoCard({ title, children }: Props) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 border hover:shadow-lg transition">
      <h3 className="text-lg font-semibold mb-3 text-green-700">{title}</h3>
      <div className="text-gray-700 leading-relaxed">{children}</div>
    </div>
  );
}
