import { useRef } from 'react';
import Popover from '@salesforce/design-system-react/components/popover';
import Button from '@salesforce/design-system-react/components/button';

export default function PopoverCustomTarget() {
	const customTarget = useRef<HTMLDivElement>(null);

	return (
		<div style={{ display: 'flex' }}>
			<Popover
				align="right"
				body={
					<p>
						Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
						eiusmod tempor incididunt ut labore et dolore magna aliqua.
					</p>
				}
				heading="Custom Target"
				id="popover-custom-target"
				onRequestTargetElement={() => customTarget.current}
			>
				<Button label="Trigger Popover" />
			</Popover>
			<div
				ref={customTarget}
				style={{
					background: '#706e6b',
					borderRadius: '4px',
					color: '#fff',
					height: '32px',
					margin: '0 0 0 30px',
					padding: '6px',
					textAlign: 'center',
					width: '132px',
				}}
			>
				Popover Target
			</div>
		</div>
	);
}
