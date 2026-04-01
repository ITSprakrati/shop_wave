export default function Spinner({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="spinner" />
      <p className="text-sm text-stone-400">{message}</p>
    </div>
  );
}
