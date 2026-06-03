import {
  Show,
  SimpleShowLayout,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  TopToolbar,
  ListButton,
  EditButton,
} from "react-admin";
import { Divider, Box } from "@mui/material";
import { InternsByManager } from "./InternsByManager";
import { DepartmentStats } from "./DepartmentStats";

const EmployeeShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
  </TopToolbar>
);

export const EmployeeShow = () => (
  <Show actions={<EmployeeShowActions />}>
    <Box p={2}>
      <SimpleShowLayout sx={{ pb: 2 }}>
        <TextField source="id" />
        <TextField source="firstname" label="Prénom" />
        <TextField source="lastname" label="Nom" />
        <EmailField source="email" label="Email" />
        <TextField source="department" label="Département" />
        <NumberField
          source="salary"
          label="Salaire"
          options={{ style: "currency", currency: "EUR" }}
        />
        <BooleanField source="active" label="Actif" />
      </SimpleShowLayout>

      <Divider sx={{ my: 2 }} />
      <DepartmentStats />

      <Divider sx={{ my: 2 }} />
      <InternsByManager />
    </Box>
  </Show>
);
