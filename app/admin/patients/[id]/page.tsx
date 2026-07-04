import { notFound } from "next/navigation";
import { PatientProfile } from "@/components/admin/PatientProfile";
import { getPatientById, getRdvsForPatient, MOCK_PATIENTS } from "@/lib/admin/mock";

export function generateStaticParams() {
  return MOCK_PATIENTS.map((p) => ({ id: p.id }));
}

export default function PatientProfilePage({ params }: { params: { id: string } }) {
  const patient = getPatientById(params.id);
  if (!patient) notFound();
  const rdvs = getRdvsForPatient(params.id);
  return <PatientProfile patient={patient} rdvs={rdvs} />;
}
