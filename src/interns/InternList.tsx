import { BooleanField, DataTable, EmailField, List } from "react-admin";

export const InternList = () => (
  <List>
    <DataTable>
      <DataTable.Col source="firstname" />
      <DataTable.Col source="lastname" />
      <DataTable.Col source="email">
        <EmailField source="email" />
      </DataTable.Col>
      <DataTable.Col source="department" />
      <DataTable.NumberCol source="salary" />
      <DataTable.Col source="active">
        <BooleanField source="active" />
      </DataTable.Col>
    </DataTable>
  </List>
);
