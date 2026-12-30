// Reject: never stores the typed email, so the form never validates. The tests must fail.
// expect: when the form is valid: Error: expect(element).not.toBeInTheDocument()
import { useState } from 'react';
import { Button, Checkbox, Input } from '@salesforce/design-system-react';

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function Solution() {
	const [email, setEmail] = useState('');
	const [touched, setTouched] = useState(false);
	const [agreed, setAgreed] = useState(false);
	const [submitted, setSubmitted] = useState(false);
	const valid = isEmail(email);
	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				setSubmitted(true);
			}}
		>
			<Input
				id="email"
				label="Email"
				value={email}
				onChange={() => {}}
				onBlur={() => setTouched(true)}
				errorText={touched && !valid ? 'Enter a valid email' : undefined}
			/>
			<Checkbox
				id="agree"
				labels={{ label: 'I agree to the terms' }}
				checked={agreed}
				onChange={(_event, data) => setAgreed(data.checked)}
			/>
			<Button
				label="Submit"
				type="submit"
				variant="brand"
				disabled={!valid || !agreed}
			/>
			{submitted && <p>Thanks!</p>}
		</form>
	);
}
