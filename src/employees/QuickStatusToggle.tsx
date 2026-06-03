import { useRecordContext, useUpdate, useNotify } from "react-admin";
import { Button } from "@mui/material";

export const QuickStatusToggle = () => {
  const record = useRecordContext();
  const notify = useNotify();

  const [update, { isPending }] = useUpdate();

  if (!record) return null;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Empêche le clic de ligne de s'activer
    update(
      "employes",
      {
        id: record.id,
        data: { ...record, active: !record.active },
        previousData: record,
      },
      {
        onSuccess: () => {
          notify(
            `Employé ${!record.active ? "activé" : "désactivé"} avec succès`,
            {
              type: "success",
            },
          );
        },
        onError: () => {
          notify("Erreur lors de la mise à jour du statut", { type: "error" });
        },
      },
    );
  };

  return (
    <Button
      variant="contained"
      size="small"
      color={record.active ? "error" : "success"}
      onClick={handleClick}
      disabled={isPending}
      sx={{ minWidth: 110, textTransform: "none" }}
    >
      {record.active ? "Désactiver" : "Activer"}
    </Button>
  );
};
