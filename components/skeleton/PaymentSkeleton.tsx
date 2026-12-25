const SkeletonBox = ({
  className = "",
}: {
  className?: string;
}) => {
  return (
    <div
      className={`bg-gray-600 rounded animate-pulse ${className}`}
    />
  );
};

const StudentDetailsSkeleton = () => {
  return (
    <div className="w-full">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Back icon */}
          <SkeletonBox className="w-[30px] h-[30px] rounded-full" />

          {/* Title */}
          <SkeletonBox className="h-7 w-48" />
        </div>

        {/* Marksheet button */}
        <SkeletonBox className="h-10 w-36 rounded-md" />
      </div>

      {/* Personal Details heading */}
      <SkeletonBox className="h-6 w-40 mt-7 mb-3" />

      {/* Personal information */}
      <div className="flex gap-5 items-center">

        {/* Profile image */}
        <SkeletonBox className="w-[120px] h-[120px] rounded-md shrink-0" />

        {/* Details grid */}
        <div className="grid md:grid-cols-3 flex-1 border border-gray-400 p-5 rounded-md gap-5">

          {/* Name */}
          <div className="flex gap-2">
            <SkeletonBox className="h-4 w-16" />
            <SkeletonBox className="h-4 w-28" />
          </div>

          {/* Roll No */}
          <div className="flex gap-2">
            <SkeletonBox className="h-4 w-16" />
            <SkeletonBox className="h-4 w-20" />
          </div>

          {/* Phone */}
          <div className="flex gap-2">
            <SkeletonBox className="h-4 w-16" />
            <SkeletonBox className="h-4 w-28" />
          </div>

          {/* Class */}
          <div className="flex gap-2">
            <SkeletonBox className="h-4 w-14" />
            <SkeletonBox className="h-4 w-20" />
          </div>

          {/* Father's name */}
          <div className="flex gap-2">
            <SkeletonBox className="h-4 w-28" />
            <SkeletonBox className="h-4 w-28" />
          </div>

          {/* Mother's name */}
          <div className="flex gap-2">
            <SkeletonBox className="h-4 w-28" />
            <SkeletonBox className="h-4 w-28" />
          </div>

        </div>
      </div>

      {/* Payment section */}
      <div className="mt-8">

        {/* Payment header */}
        <SkeletonBox className="h-6 w-44 mb-5" />

        {/* Payment cards / content */}
        <div className="border border-gray-400 rounded-md p-5 flex flex-col gap-5">

          {/* Top row */}
          <div className="flex flex-col md:flex-row gap-5">

            <div className="flex-1">
              <SkeletonBox className="h-4 w-32 mb-3" />
              <SkeletonBox className="h-10 w-full rounded-md" />
            </div>

            <div className="flex-1">
              <SkeletonBox className="h-4 w-32 mb-3" />
              <SkeletonBox className="h-10 w-full rounded-md" />
            </div>

            <div className="flex-1">
              <SkeletonBox className="h-4 w-32 mb-3" />
              <SkeletonBox className="h-10 w-full rounded-md" />
            </div>

          </div>

          {/* Payment rows */}
          <div className="flex flex-col gap-3">

            <SkeletonBox className="h-12 w-full rounded-md" />
            <SkeletonBox className="h-12 w-full rounded-md" />
            <SkeletonBox className="h-12 w-full rounded-md" />

          </div>

        </div>
      </div>

    </div>
  );
};

export default StudentDetailsSkeleton;