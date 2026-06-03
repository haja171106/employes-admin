import {
  List,
  Datagrid,
  TextField,
  EmailField,
  NumberField,
  ReferenceField,
  FunctionField,
  EditButton,
  DeleteButton,
  ShowButton,
  SelectInput,
  SearchInput,
} from "react-admin";

const internFilters = [
  <SearchInput source="q" alwaysOn key="q" />,
  <SelectInput
    key="department"
    source="department"
    label="Département"
    choices={[
      { id: "Informatique", name: "Informatique" },
      { id: "Marketing", name: "Marketing" },
      { id: "RH", name: "RH" },
      { id: "Finance", name: "Finance" },
    ]}
  />,
  <SelectInput
    key="remunerated"
    source="salary_gte"
    label="Rémunéré ?"
    choices={[{ id: 1, name: "Rémunéré" }]}
  />,
];

export const InternList = () => (
  <List filters={internFilters}>
    <Datagrid rowClick="show">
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
      <ReferenceField source="managerId" reference="employes" label="Manager">
        <FunctionField
          render={(record: { firstname: string; lastname: string }) =>
            `${record.firstname} ${record.lastname}`
          }
        />
      </ReferenceField>
      <ShowButton />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);
