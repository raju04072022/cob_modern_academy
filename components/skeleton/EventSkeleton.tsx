export default function EventSkeleton() {
  return (
    <div className="w-full flex text-black flex-col gap-5 animate-pulse">

      {/* Header */}
      <div className="flex items-center justify-between">
        {/* Events title */}
        <div className="h-8 w-28 rounded bg-gray-700" />

        {/* Desktop controls */}
        <div className="hidden items-center gap-5 md:flex">
          {/* Search */}
          <div className="h-10 w-48 rounded bg-gray-700" />

          {/* Add Events */}
          <div className="h-10 w-32 rounded bg-gray-700" />
        </div>
      </div>

      {/* Mobile controls */}
      <div className="flex items-center gap-5 md:hidden">
        {/* Search */}
        <div className="h-10 flex-1 rounded bg-gray-700" />

        {/* Add Events */}
        <div className="h-10 w-32 rounded bg-gray-700" />
      </div>

      {/* Events List */}
      <div className="flex flex-col gap-5 overflow-y-auto h-[77vh]">

        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="
              flex md:flex-row flex-col gap-5
              p-5 rounded-md
              border border-gray-600
              bg-gray-800
            "
          >

            {/* Event Image */}
            <div
              className="
                relative
                w-full md:w-1/5
                h-50 md:h-auto
                min-h-[200px]
                rounded-md
                bg-gray-700
              "
            />

            {/* Event Content */}
            <div className="flex flex-col gap-3 md:w-4/5">

              {/* Title + Date */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="h-6 w-56 rounded bg-gray-700" />
                <div className="h-4 w-24 rounded bg-gray-700" />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2">
                <div className="h-4 w-full rounded bg-gray-700" />
                <div className="h-4 w-11/12 rounded bg-gray-700" />
                <div className="h-4 w-3/4 rounded bg-gray-700" />
              </div>

              {/* Actions */}
              <div className="mt-auto flex items-center gap-5 justify-end">
                <div className="h-9 w-9 rounded bg-gray-700" />
                <div className="h-9 w-9 rounded bg-gray-700" />
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}