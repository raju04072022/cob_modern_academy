export default function LoadingSkeleton() {
  return (
          <tbody>
            {Array.from({ length:  15}).map((_, index) => (
              <tr
                key={index}
                className="border-b border-gray-600"
              >
                {/* Name */}
                <td className="px-6 py-4">
                  <div className="h-5 w-36 rounded bg-gray-700" />
                </td>

                {/* Class */}
                <td className="px-6 py-4">
                  <div className="h-5 w-16 rounded bg-gray-700" />
                </td>

                {/* Roll */}
                <td className="px-6 py-4">
                  <div className="h-5 w-14 rounded bg-gray-700" />
                </td>

                {/* Monthly fees */}
                <td className="px-6 py-4">
                  <div className="h-5 w-20 rounded bg-gray-700" />
                </td>

                {/* Admission fees */}
                <td className="px-6 py-4">
                  <div className="h-5 w-24 rounded bg-gray-700" />
                </td>

                {/* Due */}
                <td className="px-6 py-4">
                  <div className="h-5 w-20 rounded bg-gray-700" />
                </td>

                {/* Actions */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded bg-gray-700" />
                    <div className="h-9 w-9 rounded bg-gray-700" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
  );
}