/** biome-ignore-all lint/correctness/noChildrenProp: <explanation> */

import { useForm } from "@tanstack/react-form";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateTodos } from "@/lib/queries/use-create-todo";
import { todoSchema } from "@/lib/validation/todos";

interface Props {
  closeDialog: () => void;
}

const AddTodoForm = (props: Props) => {
  const { mutate } = useCreateTodos({
    onSuccess: () => {
      props.closeDialog();
    },
  });
  const form = useForm({
    validators: { onSubmit: todoSchema },
    defaultValues: {
      title: "",
    },
    onSubmit: ({ value }) => {
      mutate(value);
    },
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.Field
          name="title"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Todo Title</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Ngaceng"
                  autoComplete="off"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
        <div className="flex flex-row justify-between">
          <Button
            type="button"
            variant={"destructive"}
            onClick={props.closeDialog}
          >
            Cancel
          </Button>
          <Button disabled={form.state.isSubmitting} type="submit">
            Add
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
};

export default AddTodoForm;
