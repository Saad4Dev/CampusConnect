import { Button, Alert } from "@mui/material";
import { usePersistentState } from "../lib/storage";
import { useAuth } from "../context/AuthContext";
export function DemoApplication({ id }: { id: number }) {
  const { user } = useAuth();
  const [applications, setApplications] = usePersistentState<number[]>(
    `campusconnect_applications_${user?.id}`,
    [],
  );
  const [saved, setSaved] = usePersistentState<number[]>(
    `campusconnect_saved_${user?.id}`,
    [],
  );
  const applied = applications.includes(id);
  return (
    <div>
      <div className="flex flex-wrap gap-2 mt-3">
        <Button
          variant="contained"
          size="small"
          disabled={applied}
          onClick={() => setApplications([...applications, id])}
        >
          {applied ? "Demo application submitted" : "Apply in demo"}
        </Button>
        <Button
          variant="outlined"
          size="small"
          onClick={() =>
            setSaved(
              saved.includes(id)
                ? saved.filter((v) => v !== id)
                : [...saved, id],
            )
          }
        >
          {saved.includes(id) ? "Saved · Remove" : "Save opportunity"}
        </Button>
      </div>
      {applied && (
        <Alert severity="success" sx={{ mt: 1 }}>
          Saved on this device. No application was sent to an employer.
        </Alert>
      )}
    </div>
  );
}
