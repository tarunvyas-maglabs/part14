"use client"

import { useActionState } from "react"
import { registerUser, RegisterUserFormState } from "../actions/users"

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, {} as RegisterUserFormState)
  return(
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input id="username" type="text" name="username" defaultValue={state.values?.username} required/>
          </label>
        </div>
        {state.errors?.username && <p data-testid="username-error"  style={{ color: 'red' }}>{state.errors.username}</p>}
        <div>
          <label>
            Name
            <input id="name" type="text" name="name" defaultValue={state.values?.name} required/>
          </label>
        </div>
        {state.errors?.name && <p style={{ color: 'red' }}>{state.errors.name}</p>}
        <div>
          <label>
            Password
            <input id="password" type="password" name="password" defaultValue={state.values?.password} required/>
          </label>
        </div>
        {state.errors?.password && <p style={{ color: 'red' }}>{state.errors.password}</p>}
        <div>
          <label>
            Confirm Password
            <input id="confirm-password" type="password" name="confirm-password" defaultValue={state.values?.confirmPassword} required/>
          </label>
        </div>
        {state.errors?.confirmPassword && <p data-testid="passwordConfirm-error" style={{ color: 'red' }}>{state.errors.confirmPassword}</p>}
        <button type="submit" data-testid="register-button">register</button>
      </form>
    </div>
  )
}