import { useGetList } from "react-admin";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  Box,
} from "@mui/material";

interface StatCardProps {
  title: string;
  resource: string;
  filter?: Record<string, unknown>;
}

const StatCard = ({ title, resource, filter }: StatCardProps) => {
  const { total, isPending } = useGetList(resource, {
    pagination: { page: 1, perPage: 1 },
    filter,
  });

  return (
    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
      <Card
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <CardContent>
          <Typography color="textSecondary" gutterBottom variant="subtitle1">
            {title}
          </Typography>
          <Typography variant="h3" component="h2" color="primary">
            {isPending ? <CircularProgress size={40} /> : total || 0}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
};

export const Dashboard = () => (
  <Box mt={4} mb={4} px={2}>
    <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
      Tableau de bord
    </Typography>
    <Grid container spacing={3}>
      <StatCard title="Total employés" resource="employes" />
      <StatCard
        title="Employés actifs"
        resource="employes"
        filter={{ active: true }}
      />
      <StatCard title="Total stagiaires" resource="interns" />
      <StatCard
        title="Stagiaires rémunérés"
        resource="interns"
        filter={{ isRemunerate: true }}
      />
    </Grid>
  </Box>
);
