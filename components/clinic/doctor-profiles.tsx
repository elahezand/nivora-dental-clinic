import Image from "next/image";

export const sampleDoctors = [
  { id: "ellis", name: "Dr. Sara Ellis", role: "General dentist", position: "left", bio: "Sara helps patients plan routine care and talks through what to expect at a first checkup." },
  { id: "reed", name: "Dr. Daniel Reed", role: "Restorative dentist", position: "center", bio: "Daniel works with patients to compare options for repairing worn or damaged teeth." },
  { id: "lane", name: "Dr. Maya Lane", role: "Cosmetic dentist", position: "right", bio: "Maya starts each consultation by asking what you’d like to change about your smile." },
];

export function DoctorProfiles({ heading: Heading }: { heading: "h2" | "h3" }) {
  return <div className="doctor-profiles">
    <p className="doctor-notice">Explore different areas of dental care through these sample profiles.</p>
    <ul className="doctor-list">
      {sampleDoctors.map(({ name, role, position, bio }) => <li key={name}>
        <div className="doctor-photo">
          <Image src="/images/clinic/sample-doctors.png" alt="" fill sizes="(max-width: 680px) 300px, (max-width: 1200px) 100vw, 1200px" style={{ objectFit: "cover", objectPosition: position }} />
        </div>
        <div>
          <Heading>{name}</Heading>
          <strong>{role}</strong>
          <p>{bio}</p>
        </div>
      </li>)}
    </ul>
  </div>;
}
