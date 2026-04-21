export default function RoleOption({
  label,
  color,
}: {
  label: string;
  color: string;
}) {
  return (
    <label
      className={`p-3 rounded-lg cursor-pointer text-center text-white ${color} hover:opacity-80 transition`}
    >
      <input type="radio" name="role" value={label} className="hidden" />
      {label}
    </label>
  );
}
