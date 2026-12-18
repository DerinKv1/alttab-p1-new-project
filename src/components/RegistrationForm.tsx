// Katılımcı kayıt formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import { registerAttendeeAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";

export function RegistrationForm({ eventId }: { eventId: number }) {
  const [state, formAction, isPending] = useActionState(
    registerAttendeeAction.bind(null, eventId),
    { errors: [], values: {} },
  );

  return (
    <form action={formAction} className="form" noValidate>
      <label>
        Ad soyad
        <input name="fullName" defaultValue={state.values.fullName} />
      </label>
      <label>
        E-posta
        <input name="email" type="email" defaultValue={state.values.email} />
      </label>
      <button className="button" disabled={isPending}>
        Kaydet
      </button>
      <FormErrors errors={state.errors} />
    </form>
  );
}
