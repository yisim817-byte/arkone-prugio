import { createFileRoute, redirect } from "@tanstack/react-router";
import { searchParams } from "@/lib/sales-state";

// ARK-1226-FCFSALL: 통합 관심고객등록(아파트 선택)으로 넘긴다. 유입 정보(utm · src)는 그대로 둔다.
export const Route = createFileRoute("/fcfs")({
  beforeLoad: () => {
    const q = searchParams();
    q.set("product", "apt");
    throw redirect({ href: `/register?${q}`, statusCode: 302 });
  },
});
