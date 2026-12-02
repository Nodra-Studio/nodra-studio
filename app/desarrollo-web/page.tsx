import { ServicePage, serviceMetadata } from "@/components/service-page";
import { getService } from "@/lib/services";

const service = getService("desarrollo-web");

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePage service={service} />;
}
