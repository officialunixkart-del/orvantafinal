import { OrvantaSparkle } from "@/components/brand/orvanta-logo";

export default function DashboardLoading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <OrvantaSparkle size={26} className="animate-pulse text-[#FF0A7B]" />
    </div>
  );
}
