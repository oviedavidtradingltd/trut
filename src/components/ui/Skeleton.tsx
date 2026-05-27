interface SkeletonProps {
  className?: string;
  lines?: number;
  variant?: "text" | "card" | "avatar" | "button" | "stat";
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} />;
}

export function SkeletonCard() {
  return (
    <div className="bg-white border border-outline-variant/20 rounded-2xl p-6 shadow-card flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-10 rounded-xl" />
      </div>
      <Skeleton className="h-9 w-40" />
      <Skeleton className="h-3 w-28" />
    </div>
  );
}

export function SkeletonTableRow() {
  return (
    <tr className="border-b border-outline-variant/10">
      <td className="py-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-52" />
        </div>
      </td>
      <td className="py-4">
        <Skeleton className="h-6 w-20 rounded-full" />
      </td>
      <td className="py-4">
        <Skeleton className="h-4 w-24" />
      </td>
      <td className="py-4">
        <Skeleton className="h-4 w-20" />
      </td>
    </tr>
  );
}

export function SkeletonAvatar({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-8 h-8", md: "w-10 h-10", lg: "w-14 h-14" };
  return <Skeleton className={`${sizes[size]} rounded-full`} />;
}
