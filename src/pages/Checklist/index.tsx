import ChecklistComponent from "../../components/CheckList";

export default function Checklist() {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-3 pt-16">
      <h3>Checklist(apenas online)</h3>
      <ChecklistComponent />
    </div>
  );
}
