
export default function StudentRowSkeleton() {
  return (
    <tr className="animate-pulse border-b border-gray-600">
      {/* Name */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3">
            <div className="h-4 w-32 rounded bg-gray-700" />
            <div className="h-5 w-5 rounded-full bg-gray-700" />
          </div>
        </div>
      </td>

      {/* Class */}
      <td className="px-6 py-4">
        <div className="h-4 w-12 rounded bg-gray-700" />
      </td>

      {/* Roll No */}
      <td className="px-6 py-4">
        <div className="h-4 w-10 rounded bg-gray-700" />
      </td>

      {/* Monthly Fees */}
      <td className="px-6 py-4">
        <div className="h-4 w-16 rounded bg-gray-700" />
      </td>

      {/* Registration Fees */}
      <td className="px-6 py-4">
        <div className="h-4 w-20 rounded bg-gray-700" />
      </td>

      {/* Due Fees */}
      <td className="px-6 py-4">
        <div className="h-4 w-16 rounded bg-gray-700" />
      </td>

      {/* Actions */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-gray-700" />
          <div className="h-8 w-8 rounded bg-gray-700" />
        </div>
      </td>
    </tr>
  );
}

