import {
  Edit,
  SimpleForm,
  TextInput,
  SelectInput,
  BooleanInput,
  required,
  email,
  useRecordContext,
} from "react-admin";
import { SalaryInput, ManagerInput } from "./InternCreate";

const InternTitle = () => {
  const record = useRecordContext();
  if (!record) return null;
  return (
    <span>
      Modifier : {record.firstname} {record.lastname}
    </span>
  );
};

export const InternEdit = () => (
  <Edit title={<InternTitle />}>
    <SimpleForm>
      <TextInput
        source="firstname"
        label="Prénom"
        validate={[required()]}
        fullWidth
      />
      <TextInput
        source="lastname"
        label="Nom"
        validate={[required()]}
        fullWidth
      />
      <TextInput
        source="email"
        label="Email"
        validate={[required(), email()]}
        fullWidth
      />
      <SelectInput
        source="department"
        label="Département"
        validate={[required()]}
        choices={[
          { id: "Informatique", name: "Informatique" },
          { id: "Marketing", name: "Marketing" },
          { id: "RH", name: "RH" },
          { id: "Finance", name: "Finance" },
        ]}
        fullWidth
      />
      <BooleanInput source="isRemunerate" label="Est rémunéré ?" />
      <SalaryInput />
      <ManagerInput />
    </SimpleForm>
  </Edit>
);
