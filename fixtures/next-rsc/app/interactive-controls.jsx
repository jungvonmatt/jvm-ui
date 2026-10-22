"use client";

import { useRef, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Field,
  Input,
  Select,
  SelectItem,
  Toggle,
} from "@jungvonmatt/ui";

export function InteractiveControls({ initialChecked }) {
  const [checked, setChecked] = useState(initialChecked);
  const [submitted, setSubmitted] = useState(null);
  const [emailError, setEmailError] = useState("");
  const emailRef = useRef(null);

  function submitPreferences(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSubmitted(null);

    if (values.email === "taken@example.com") {
      setEmailError("This email is already registered.");
      emailRef.current?.focus();
      return;
    }

    setEmailError("");
    setSubmitted(values);
  }

  return (
    <section className="space-y-6">
      <Toggle
        aria-label="Enable fixture control"
        checked={checked}
        onCheckedChange={setChecked}
      />
      <form
        aria-label="Preferences"
        className="space-y-4"
        onSubmit={submitPreferences}
      >
        <Field label="Email" hint="Used for notifications." error={emailError}>
          <Input
            ref={emailRef}
            name="email"
            type="email"
            required
            onChange={() => setEmailError("")}
          />
        </Field>
        <Field label="Brand color">
          <Select name="color" required placeholder="Choose a color">
            <SelectItem value="green">Green</SelectItem>
            <SelectItem value="ink">Ink</SelectItem>
          </Select>
        </Field>
        <Field label="Accept terms" hint="Required to continue.">
          <Checkbox name="terms" value="accepted" required />
        </Field>
        <Field label="Receive updates">
          <Checkbox name="updates" />
        </Field>
        <Field label="Locked preference">
          <Checkbox name="lockedPreference" defaultChecked disabled />
        </Field>
        <Field label="Locked color">
          <Select name="lockedColor" defaultValue="ink" disabled>
            <SelectItem value="ink">Ink</SelectItem>
          </Select>
        </Field>
        <Button type="submit" variant="primary">Save preferences</Button>
        <output aria-label="Submitted values" className="block text-small">
          {submitted ? JSON.stringify(submitted) : ""}
        </output>
      </form>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Review guidelines</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Project guidelines</DialogTitle>
          <DialogDescription>
            Review every section before closing this dialog.
          </DialogDescription>
          <Field label="Guideline note">
            <Input />
          </Field>
          {Array.from({ length: 12 }, (_, index) => (
            <p key={index} className="mt-4 text-body">
              Section {index + 1}: Keep project information accurate, explain
              decisions clearly, and share updates with your team before making
              consequential changes.
            </p>
          ))}
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <DialogClose asChild>
              <Button>Done</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="danger">Delete project</Button>
        </AlertDialogTrigger>
        <AlertDialogContent overlayClassName="consumer-confirmation-overlay">
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone.
          </AlertDialogDescription>
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <AlertDialogCancel asChild>
              <Button>Cancel</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button variant="danger">Confirm deletion</Button>
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
