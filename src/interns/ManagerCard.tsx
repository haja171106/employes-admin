import { useRecordContext, useGetOne } from "react-admin";
import {
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";

export const ManagerCard = () => {
  const record = useRecordContext();

  const { data, isPending, error } = useGetOne(
    "employes",
    { id: record?.managerId },
    { enabled: !!record?.managerId },
  );

  if (!record?.managerId) {
    return null;
  }

  if (isPending) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">Erreur lors du chargement du manager</Alert>;
  }

  if (!data) {
    return null;
  }

  return (
    <Card sx={{ mt: 2, minWidth: 275 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          Carte du Manager
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          <strong>Nom complet :</strong> {data.firstname} {data.lastname}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          <strong>Département :</strong> {data.department}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          <strong>Email :</strong>{" "}
          <a href={`mailto:${data.email}`}>{data.email}</a>
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          <strong>Statut :</strong> {data.active ? "Actif" : "Inactif"}
        </Typography>
      </CardContent>
    </Card>
  );
};
