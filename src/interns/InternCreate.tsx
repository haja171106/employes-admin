import {
  Create,
  SimpleForm,
  TextInput,
  BooleanInput,
  NumberInput,
  SelectInput,
  ReferenceInput,
  required,
  email,
} from "react-admin";
import { useWatch } from "react-hook-form";

export const SalaryInput = () => {
  const isRemunerate = useWatch({ name: "isRemunerate" });
  return (
    <NumberInput
      source="salary"
      label="Rémunération"
      validate={isRemunerate ? [required()] : []}
      fullWidth
    />
  );
};

export const ManagerInput = () => {
  const department = useWatch({ name: "department" });
  return (
    <ReferenceInput
      source="managerId"
      reference="employes"
      filter={{ department, active: true }}
    >
      <SelectInput
        optionText={(choice) => `${choice.firstname} ${choice.lastname}`}
        label="Manager"
        validate={[required()]}
        fullWidth
      />
    </ReferenceInput>
  );
};

export const InternCreate = () => (
  <Create>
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
      <BooleanInput
        source="isRemunerate"
        label="Est rémunéré ?"
        defaultValue={false}
      />
      <SalaryInput />
      <ManagerInput />
    </SimpleForm>
  </Create>
);
