export default function DashboardSkeleton() {
  return (
    <div className="flex gap-5 flex-wrap animate-pulse">

      {/* Students */}
      <div
        className="
          md:p-10 p-5
          bg-gray-700
          h-max
          flex flex-col items-center gap-5
          rounded-sm
          w-[160px]
        "
      >
        <div className="h-10 w-20 rounded bg-gray-600" />
        <div className="h-5 w-20 rounded bg-gray-600" />
      </div>

      {/* Teachers */}
      <div
        className="
          md:p-10 p-5
          bg-gray-700
          h-max
          flex flex-col items-center gap-5
          rounded-sm
          w-[160px]
        "
      >
        <div className="h-10 w-20 rounded bg-gray-600" />
        <div className="h-5 w-20 rounded bg-gray-600" />
      </div>

      {/* Student Received */}
      <div
        className="
          md:p-10 p-5
          bg-gray-700
          flex flex-col items-center gap-5
          rounded-sm
          w-[220px]
        "
      >
        <div className="h-4 w-16 rounded bg-gray-600" />
        <div className="h-9 w-36 rounded bg-gray-600" />
        <div className="h-5 w-40 rounded bg-gray-600" />
      </div>

      {/* Student Due */}
      <div
        className="
          md:p-10 p-5
          bg-gray-700
          flex flex-col items-center gap-5
          rounded-sm
          w-[220px]
        "
      >
        <div className="h-4 w-16 rounded bg-gray-600" />
        <div className="h-9 w-36 rounded bg-gray-600" />
        <div className="h-5 w-40 rounded bg-gray-600" />
      </div>

      {/* Teacher Paid */}
      <div
        className="
          md:p-10 p-5
          bg-gray-700
          flex flex-col items-center gap-5
          rounded-sm
          w-[220px]
        "
      >
        <div className="h-4 w-16 rounded bg-gray-600" />
        <div className="h-9 w-36 rounded bg-gray-600" />
        <div className="h-5 w-40 rounded bg-gray-600" />
      </div>

      {/* Teacher Due */}
      <div className="flex gap-5">
      <div
        className="
          md:p-10 p-5
          bg-gray-700
          h-max
          flex flex-col items-center gap-5
          rounded-sm
          w-[220px]
        "
      >
        <div className="h-4 w-16 rounded bg-gray-600" />
        <div className="h-9 w-36 rounded bg-gray-600" />
        <div className="h-5 w-40 rounded bg-gray-600" />
      </div>

      {/* Monthly Overview */}
     <div
      className="md:p-10 p-5 bg-gray-700 h-max flex flex-col gap-5 rounded-sm"
      style={{ boxShadow: "0px 0px 10px rgba(0,0,0,0.3)" }}
    >
      {/* Month input skeleton */}
      <div className="h-10 w-40 bg-gray-600 rounded animate-pulse" />

      {/* Cards */}
      <div className="flex gap-5 flex-col md:flex-row">

        {/* Student card */}
        <div
          className="md:p-10 p-5 bg-gray-700 h-max flex flex-col gap-5 rounded-sm w-full"
          style={{ boxShadow: "0px 0px 10px rgba(0,0,0,0.3)" }}
        >
          {/* Heading */}
          <div className="h-4 w-64 bg-gray-600 rounded animate-pulse" />

          {/* Grant Total */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gray-600 rounded-sm animate-pulse" />
            <div className="h-4 w-20 bg-gray-600 rounded animate-pulse" />
            <div className="h-8 w-28 bg-gray-600 rounded animate-pulse ml-auto" />
          </div>

          {/* Collected */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gray-600 rounded-sm animate-pulse" />
            <div className="h-4 w-20 bg-gray-600 rounded animate-pulse" />
            <div className="h-8 w-28 bg-gray-600 rounded animate-pulse ml-auto" />
          </div>

          {/* Due */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gray-600 rounded-sm animate-pulse" />
            <div className="h-4 w-12 bg-gray-600 rounded animate-pulse" />
            <div className="h-8 w-28 bg-gray-600 rounded animate-pulse ml-auto" />
          </div>
        </div>

        {/* Teacher card */}
        <div
          className="md:p-10 p-5 bg-gray-700 h-max flex flex-col gap-5 rounded-sm w-full"
          style={{ boxShadow: "0px 0px 10px rgba(0,0,0,0.3)" }}
        >
          {/* Heading */}
          <div className="h-4 w-64 bg-gray-600 rounded animate-pulse" />

          {/* Grant Total */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gray-600 rounded-sm animate-pulse" />
            <div className="h-4 w-20 bg-gray-600 rounded animate-pulse" />
            <div className="h-8 w-28 bg-gray-600 rounded animate-pulse ml-auto" />
          </div>

          {/* Paid */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gray-600 rounded-sm animate-pulse" />
            <div className="h-4 w-12 bg-gray-600 rounded animate-pulse" />
            <div className="h-8 w-28 bg-gray-600 rounded animate-pulse ml-auto" />
          </div>

          {/* Due */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gray-600 rounded-sm animate-pulse" />
            <div className="h-4 w-12 bg-gray-600 rounded animate-pulse" />
            <div className="h-8 w-28 bg-gray-600 rounded animate-pulse ml-auto" />
          </div>
        </div>

      </div>
    </div>
    </div>

    </div>
  );
}