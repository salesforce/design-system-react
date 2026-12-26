import {
	Button,
	ButtonGroup,
	PageHeader,
	PageHeaderControl,
} from '@salesforce/design-system-react';

export default function RelatedListTrail() {
	return (
		<PageHeader
			variant="related-list"
			title="Contacts"
			label="Acme"
			trail={[
				<a key="1" href="#accounts" onClick={(e) => e.preventDefault()}>
					Accounts
				</a>,
				<a key="2" href="#acme" onClick={(e) => e.preventDefault()}>
					Acme
				</a>,
			]}
			info="10 items • Sorted by Name"
			actions={
				<PageHeaderControl>
					<ButtonGroup>
						<Button label="Add Contact" variant="neutral" />
					</ButtonGroup>
				</PageHeaderControl>
			}
		/>
	);
}
