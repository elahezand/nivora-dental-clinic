import { sampleDoctors } from "../../../components/clinic/doctors";
import { services } from "../../../components/clinic/services";
import { Interior } from "../../../components/layout/interior";
import { EmmaIntro } from "../../../components/nurse/emma-intro";

export const metadata = { title: "Plan a visit" };

export default async function AppointmentPage({ searchParams }: {
  searchParams: Promise<{ service?: string; doctor?: string }>;
}) {
  const { service, doctor } = await searchParams;
  return <Interior title="Plan a visit" description="Choose your care and dentist, then sign in to request a time.">
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
      <EmmaIntro portrait="services" label="Emma introduces visit planning"
        message="I’m Emma. Pick the care and dentist you’d like, then sign in to save a preferred time with your account." />
      <form action="/book" method="get" className="surface-card grid gap-5 p-6 sm:p-8">
        <label className="grid gap-2 font-semibold">Type of care
          <select className="field-control" name="service" required defaultValue={service ?? ""}>
            <option value="">Choose a service</option>
            {services.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <label className="grid gap-2 font-semibold">Dentist
          <select className="field-control" name="doctor" required defaultValue={doctor ?? ""}>
            <option value="">Choose a dentist</option>
            {sampleDoctors.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <button className="action-primary" type="submit">Continue</button>
      </form>
    </div>
  </Interior>;
}
