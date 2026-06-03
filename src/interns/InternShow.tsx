import {
  Show,
  SimpleShowLayout,
  TextField,
  EmailField,
  NumberField,
  ReferenceField,
  FunctionField,
} from "react-admin";
import { Box, Typography, Divider } from "@mui/material";
import { ManagerCard } from "./ManagerCard";

export const InternShow = () => (
  <Show>
    <Box p={2}>
      <Typography variant="h6" gutterBottom>
        Informations du stagiaire
      </Typography>
      <SimpleShowLayout sx={{ pb: 2 }}>
        <TextField source="firstname" label="Prénom" />
        <TextField source="lastname" label="Nom" />
        <EmailField source="email" label="Email" />
        <TextField source="department" label="Département" />
        <NumberField
          source="salary"
          label="Rémunération"
          options={{ style: "currency", currency: "EUR" }}
          emptyText="Non rémunéré"
        />
        <ReferenceField
          source="managerId"
          reference="employes"
          label="Manager"
          link="show"
        >
          <FunctionField
            render={(record: { firstname: string; lastname: string }) =>
              `${record.firstname} ${record.lastname}`
            }
          />
        </ReferenceField>
      </SimpleShowLayout>

      <Divider sx={{ my: 2 }} />

      <Typography variant="h6" gutterBottom>
        Détails du Manager
      </Typography>
      <ManagerCard />
    </Box>
  </Show>
);
