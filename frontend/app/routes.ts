
import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("routes/layout.tsx", [
    index("routes/home.tsx"),
    route("soc", "routes/soc.tsx"),
    route("pentest", "routes/pentest.tsx"),
    route("vulnerabilities", "routes/vulnerabilities.tsx"),
    route("reports", "routes/reports.tsx"),
  ]),
] satisfies RouteConfig;
