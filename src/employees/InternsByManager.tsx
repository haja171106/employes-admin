import { useRecordContext, useGetList, Link } from "react-admin";
import {
  Typography,
  Box,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Alert,
} from "@mui/material";

export const InternsByManager = () => {
  const record = useRecordContext();

  const { data, total, isPending, error } = useGetList(
    "interns",
    {
      pagination: { page: 1, perPage: 100 },
      sort: { field: "firstname", order: "ASC" },
      filter: { managerId: record?.id },
    },
    { enabled: !!record?.id },
  );

  if (!record?.id) return null;

  if (isPending) return <CircularProgress size={24} />;
  if (error)
    return (
      <Alert severity="error">Erreur lors du chargement des stagiaires</Alert>
    );

  return (
    <Box mt={3}>
      <Typography variant="h6" gutterBottom>
        Stagiaires encadrés ({total || 0})
      </Typography>
      {!data || data.length === 0 ? (
        <Typography variant="body2" color="textSecondary">
          Cet employé n&apos;encadre aucun stagiaire actuellement.
        </Typography>
      ) : (
        <List dense>
          {data.map((intern) => (
            <ListItem key={intern.id} disableGutters>
              <ListItemText
                primary={
                  <Link
                    to={`/interns/${intern.id}/show`}
                    style={{ textDecoration: "none", color: "#1976d2" }}
                  >
                    {intern.firstname} {intern.lastname}
                  </Link>
                }
                secondary={intern.email}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};
