'use client'
import { useTransition } from "react";
import { Button } from "../ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { submitResult } from "@/app/actions/congratsActions";

const formSchema = z.object({
  name: z.string().min(2).max(50),
  time: z.coerce.number()
    .positive("Time must be a positive number")
    .nullable(),
});

type FormInput = z.input<typeof formSchema>;
type FormOutput = z.output<typeof formSchema>;

const UserForm = () => {
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      time: null,
    },
  });

const onSubmit: SubmitHandler<FormOutput> = async (values: FormOutput) => {
  startTransition(async () => {
    const result = await submitResult(values);

    if (result.success) {
      form.reset();
    } else {
      form.setError("root", { message: result.error });
    }
  });
};

  return (
    <div className="w-full max-w-md rounded-lg border p-6 shadow-sm flex flex-col gap-6">
      <h3 className="text-lg font-semibold text-center">Push Your Result</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit as SubmitHandler<FormInput>)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Time</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Enter your time"
                    onBlur={field.onBlur}
                    ref={field.ref}
                    value={String(field.value ?? '')} 
                    onChange={(e) => {
                      const value = e.target.value;
                      field.onChange(value === '' ? null : value);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {form.formState.errors.root && (
            <p className="text-sm font-medium text-destructive">{form.formState.errors.root.message}</p>
          )}
          <Button type="submit" className="w-full cursor-pointer active:bg-black/70" disabled={isPending}>
            {isPending ? "Submitting..." : "Push result"}
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default UserForm