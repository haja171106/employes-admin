import { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from "@mui/material";
import {
  useCreate,
  useNotify,
  useRefresh,
  Form,
  TextInput,
  ReferenceInput,
  SelectInput,
  required,
} from "react-admin";

export const QuickInternCreateButton = () => {
  const [open, setOpen] = useState(false);
  const [create, { isPending, error }] = useCreate();
  const notify = useNotify();
  const refresh = useRefresh();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleSubmit = (data: any) => {
    create(
      "interns",
      { data },
      {
        onSuccess: () => {
          notify("Stagiaire ajouté avec succès", { type: "success" });
          refresh();
          handleClose();
        },
        onError: () => {
          notify("Erreur lors de la création du stagiaire", { type: "error" });
        },
      },
    );
  };

  return (
    <>
      <Button
        variant="outlined"
        color="primary"
        onClick={handleOpen}
        sx={{ mr: 1, ml: 1, textTransform: "none" }}
      >
        Ajouter stagiaire rapide
      </Button>
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Ajouter un stagiaire (Création rapide)</DialogTitle>
        <Form onSubmit={handleSubmit}>
          <DialogContent>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {(error as Error).message}
              </Alert>
            )}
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
            <ReferenceInput
              source="managerId"
              reference="employes"
              filter={{ active: true }}
            >
              <SelectInput
                optionText={(choice) =>
                  `${choice.firstname} ${choice.lastname}`
                }
                label="Manager (Actif)"
                validate={[required()]}
                fullWidth
              />
            </ReferenceInput>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} disabled={isPending}>
              Annuler
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={isPending}
            >
              {isPending ? "Création..." : "Créer"}
            </Button>
          </DialogActions>
        </Form>
      </Dialog>
    </>
  );
};
