import { Button } from "@repo/ui/components/button"
import { useNavigate } from "react-router"
import DashboardContainer from "@/components/dashboard/dashboardContainer"

const stats = [
  { label: "Today's Sales", value: "$0.00" },
  { label: "Orders", value: "0" },
  { label: "Products", value: "0" },
  { label: "Customers", value: "0" },
]

export default function DashboardPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground text-sm">
            Overview of your store.
          </p>
        </div>
        <DashboardContainer />
        <Button onClick={() => navigate("/orders")}>New Order</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl border p-4">
            <p className="text-muted-foreground text-sm">{stat.label}</p>
            <p className="mt-1 text-2xl font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
