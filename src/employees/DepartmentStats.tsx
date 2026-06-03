import { useRecordContext, useGetList } from "react-admin";
import { Typography, Box, CircularProgress } from "@mui/material";

export const DepartmentStats = () => {
  const record = useRecordContext();

  const { total, isPending } = useGetList(
    "employes",
    {
      // Optimization: we only want the total count, not the data list
      pagination: { page: 1, perPage: 1 },
      sort: { field: "id", order: "ASC" },
      filter: { department: record?.department, active: true },
    },
    { enabled: !!record?.department },
  );

  if (!record?.department) return null;

  if (isPending) return <CircularProgress size={20} />;

  // Subtract 1 if the current employee is active to get the number of *colleagues*
  const colleaguesCount = Math.max(0, (total || 0) - (record.active ? 1 : 0));

  return (
    <Box
      mt={3}
      p={2}
      border="1px solid #e0e0e0"
      borderRadius="4px"
      bgcolor="#f9f9f9"
    >
      <Typography variant="h6" color="primary" gutterBottom>
        Statistiques du département ({record.department})
      </Typography>
      <Typography variant="body1">
        Nombre de collègues actifs : <strong>{colleaguesCount}</strong>
      </Typography>
    </Box>
  );
};
